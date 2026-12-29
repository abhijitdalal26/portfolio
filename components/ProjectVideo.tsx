export function ProjectVideo({ src, poster, portrait, fill }: { src: string; poster?: string; portrait?: boolean; fill?: boolean }) {
  if (fill) {
    return (
      <video
        controls
        playsInline
        preload={poster ? "none" : "metadata"}
        poster={poster}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          display: "block",
          objectFit: "cover",
          background: "#0b0e14",
        }}
      >
        <source src={src} type="video/mp4" />
      </video>
    );
  }
  return (
    <video
      controls
      playsInline
      preload={poster ? "none" : "metadata"}
      poster={poster}
      style={{
        width: "100%",
        height: portrait ? "auto" : undefined,
        display: "block",
        verticalAlign: "top",
        aspectRatio: portrait ? "392 / 850" : undefined,
        objectFit: portrait ? "cover" : undefined,
        background: portrait ? "#0b0e14" : undefined,
      }}
    >
      <source src={src} type="video/mp4" />
    </video>
  );
}