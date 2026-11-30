/**
 * Link marks. They carry aria-hidden and no text of their own: an applicant
 * tracking system reads the label and the href beside them, and a parser that
 * ignores vector art loses nothing.
 */
export function LinkMark({ kind }: { kind: "site" | "linkedin" | "github" }) {
  const common = {
    width: 9.5,
    height: 9.5,
    viewBox: "0 0 16 16",
    fill: "currentColor",
    "aria-hidden": true as const,
    // Tailwind's preflight sets svg { display: block }, which would push the
    // icon onto its own line inside the (inline) <a> - force it back inline
    // rather than relying on the browser default.
    style: { display: "inline-block", flexShrink: 0 },
  };

  if (kind === "linkedin") {
    return (
      <svg {...common}>
        <path d="M2.4 0A2.4 2.4 0 0 0 0 2.4v11.2A2.4 2.4 0 0 0 2.4 16h11.2a2.4 2.4 0 0 0 2.4-2.4V2.4A2.4 2.4 0 0 0 13.6 0H2.4Zm1.3 5.3h2.2v7.2H3.7V5.3Zm1.1-3.4c.7 0 1.3.6 1.3 1.3s-.6 1.3-1.3 1.3-1.3-.6-1.3-1.3.6-1.3 1.3-1.3ZM7.4 5.3h2.1v1c.3-.6 1-1.2 2.1-1.2 1.6 0 2.6 1 2.6 3.1v4.3h-2.2V8.6c0-1-.4-1.6-1.2-1.6-.7 0-1.2.5-1.3 1.1v4.4H7.4V5.3Z" />
      </svg>
    );
  }

  if (kind === "github") {
    return (
      <svg {...common}>
        <path d="M8 0a8 8 0 0 0-2.5 15.6c.4.1.5-.2.5-.4v-1.4c-2.2.5-2.7-1-2.7-1-.4-1-.9-1.2-.9-1.2-.7-.5 0-.5 0-.5.8.1 1.2.8 1.2.8.7 1.2 1.9.9 2.4.7.1-.5.3-.9.5-1.1-1.8-.2-3.6-.9-3.6-3.9 0-.9.3-1.6.8-2.1-.1-.2-.4-1 .1-2.1 0 0 .6-.2 2.1.8a7.3 7.3 0 0 1 3.8 0c1.5-1 2.1-.8 2.1-.8.5 1.1.2 1.9.1 2.1.5.5.8 1.2.8 2.1 0 3-1.8 3.7-3.6 3.9.4.3.7.9.7 1.8v2.6c0 .2.1.5.6.4A8 8 0 0 0 8 0Z" />
      </svg>
    );
  }

  return (
    <svg {...common}>
      <path d="M8 0a8 8 0 1 0 0 16A8 8 0 0 0 8 0Zm5.4 4.8h-2a12 12 0 0 0-.9-2.3 6.5 6.5 0 0 1 2.9 2.3ZM8 1.5c.5.6 1.1 1.7 1.5 3.3h-3C6.9 3.2 7.5 2.1 8 1.5ZM1.7 9.6a6.6 6.6 0 0 1 0-3.2h2.3a15.6 15.6 0 0 0 0 3.2H1.7Zm.9 1.6h2a12 12 0 0 0 .9 2.3 6.5 6.5 0 0 1-2.9-2.3Zm2-6.4h-2a6.5 6.5 0 0 1 2.9-2.3 12 12 0 0 0-.9 2.3ZM8 14.5c-.5-.6-1.1-1.7-1.5-3.3h3c-.4 1.6-1 2.7-1.5 3.3Zm1.8-4.9H6.2a14 14 0 0 1 0-3.2h3.6a14 14 0 0 1 0 3.2Zm.7 3.9a12 12 0 0 0 .9-2.3h2a6.5 6.5 0 0 1-2.9 2.3Zm1.5-3.9a15.6 15.6 0 0 0 0-3.2h2.3a6.6 6.6 0 0 1 0 3.2H12Z" />
    </svg>
  );
}
