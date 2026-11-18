import { useRef, type ComponentProps } from "react";

type VideoPreviewProps = Omit<ComponentProps<"video">, "src" | "children" | "autoPlay"> & {
  src: string;
};

/** Show an early frame when the uploaded file has no separate poster image. */
export function VideoPreview({ src, poster, ...props }: VideoPreviewProps) {
  return <PreviewPlayer key={src} src={src} poster={poster} {...props} />;
}

function PreviewPlayer({ src, poster, ...props }: VideoPreviewProps) {
  const started = useRef(false);

  return (
    <video
      {...props}
      src={src}
      poster={poster}
      controls
      playsInline
      preload={poster ? "none" : "metadata"}
      onLoadedMetadata={(event) => {
        const video = event.currentTarget;
        if (!poster && !started.current && video.paused && Number.isFinite(video.duration) && video.duration > 0) {
          // Seeking asks the browser to decode a frame, including on mobile Safari.
          video.currentTime = Math.min(1, video.duration / 2);
        }
        props.onLoadedMetadata?.(event);
      }}
      onPlay={(event) => {
        if (!started.current) {
          started.current = true;
          // Previewing a later frame must not skip the beginning during playback.
          if (!poster) event.currentTarget.currentTime = 0;
        }
        props.onPlay?.(event);
      }}
    >
      Seu navegador não suporta este vídeo. <a href={src} target="_blank" rel="noopener noreferrer">Abrir vídeo</a>
    </video>
  );
}
