/** Letters slide up and are replaced by a copy from below on hover (see .char-label in globals.css). */
export default function CharLabel({ text }: { text: string }) {
  return (
    <>
      <span className="sr-only">{text}</span>
      <span className="char-label" aria-hidden>
        {[...text].map((c, i) => (
          <span key={i} style={{ transitionDelay: `${i * 0.018}s` }}>
            {c === " " ? "\u00A0" : c}
          </span>
        ))}
      </span>
    </>
  );
}
