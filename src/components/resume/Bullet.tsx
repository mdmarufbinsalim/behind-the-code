import type { ResumeBullet } from "@content/resume";

/**
 * A literal bullet character rather than list-style: disc - a CSS marker doesn't
 * reliably survive into a PDF's text layer, so some extractors read a bulleted
 * list as an unmarked paragraph. This one always comes through, and it's left in
 * the accessibility tree rather than aria-hidden so a tag-tree-based extractor
 * sees it too.
 */
export function Bullet({ bullet }: { bullet: ResumeBullet }) {
  const { text, project } =
    typeof bullet === "string" ? { text: bullet, project: undefined } : bullet;

  return (
    <li>
      <span className="resume-bullet-mark">{"\u2022 "}</span>
      {project && (
        <>
          <strong>{project.name}</strong> (
          <a href={`https://${project.domain}`}>{project.domain}</a>):{" "}
        </>
      )}
      {text}
    </li>
  );
}

export const bulletKey = (bullet: ResumeBullet) =>
  typeof bullet === "string" ? bullet : bullet.text;
