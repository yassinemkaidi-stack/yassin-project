// Adapted from MIT-licensed red1-for-hek/portfolio-website (HoverLinks.tsx)
export function HoverLink({ text }: { text: string }) {
  return (
    <span className="hover-link-group">
      <span className="hover-link-track">
        <span className="block">{text}</span>
        <span className="hover-link-clone block" aria-hidden="true">
          {text}
        </span>
      </span>
    </span>
  );
}
