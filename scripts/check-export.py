"""Verify the static production export using python scripts/check-export.py."""
from html.parser import HTMLParser
import json
from pathlib import Path
from urllib.parse import urlsplit
from xml.etree import ElementTree

out = Path(__file__).resolve().parents[1] / "out"
robots = (out / "robots.txt").read_text()
assert "User-Agent: *" in robots and "Allow: /" in robots
sitemap = ElementTree.parse(out / "sitemap.xml")
urls = [node.text for node in sitemap.findall(".//{*}loc")]
assert urls and len(urls) == len(set(urls))


class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.meta = {}
        self.links = []
        self.headings = 0
        self.schema = False

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "meta":
            self.meta[a.get("name") or a.get("property")] = a.get("content")
        if tag == "link" and a.get("rel") == "canonical":
            self.links.append(a["href"])
        if tag == "h1":
            self.headings += 1
        if tag == "script":
            self.schema = a.get("type") == "application/ld+json"
        for resource in [a.get("src"), a.get("poster"), *[c.strip().split(" ")[0] for c in a.get("srcset", "").split(",")]]:
            if resource and resource.startswith("/") and not resource.startswith("//"):
                assert (out / urlsplit(resource).path[1:]).is_file(), resource

    def handle_data(self, data):
        if self.schema:
            json.loads(data)

    def handle_endtag(self, tag):
        if tag == "script":
            self.schema = False


for url in urls:
    path = urlsplit(url).path.strip("/") or "index"
    page = Page()
    page.feed((out / (path + ".html")).read_text(encoding="utf8"))
    assert page.headings == 1, url
    assert [link.rstrip("/") for link in page.links] == [url.rstrip("/")], url
    assert page.meta["og:url"].rstrip("/") == url.rstrip("/"), url
    assert page.meta["description"] and page.meta["og:image"], url
    assert "noindex" not in page.meta.get("robots", ""), url
print(f"Verified {len(urls)} sitemap pages, metadata, structured data and local media.")
