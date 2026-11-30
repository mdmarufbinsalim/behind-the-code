import { resume } from "@content/resume";
import { Bullet, bulletKey } from "./Bullet";
import { LinkMark } from "./LinkMark";

/**
 * One column, real headings, no tables and no text trapped in images - the
 * layout an applicant tracking system can actually read. Fits one A4 page.
 */
export function TemplateM3vz() {
  return (
    <article className="resume border border-neutral-200 bg-white p-[14mm] text-black print:border-0 print:p-0 dark:border-neutral-800">
      <header className="resume-head">
        <h1>{resume.name}</h1>
        <p className="resume-contact">
          {resume.headline} · {resume.location}
        </p>
        <p className="resume-contact">{resume.phone}</p>
        <p className="resume-contact">
          <a href={`mailto:${resume.email}`}>{resume.email}</a>
        </p>
        <p className="resume-contact resume-links">
          {resume.links.map((link) => (
            <a key={link.href} href={link.href} className="resume-link">
              <LinkMark kind={link.kind} />
              {link.label}
            </a>
          ))}
        </p>
      </header>

      <section>
        <h2>Summary</h2>
        <p>{resume.summary}</p>
      </section>

      <section>
        <h2>Skills</h2>
        <ul className="resume-skills two-up">
          {resume.skills.map((skill) => (
            <li key={skill.group}>
              <strong>{skill.group}:</strong> {skill.items.join(", ")}
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2>Experience</h2>
        {resume.experience.map((job) => (
          <div key={`${job.company}-${job.start}`} className="resume-entry">
            <div className="resume-entry-head">
              <h3>
                {job.role}, {job.company}
              </h3>
              <span className="resume-dates">
                {job.start} - {job.end}
              </span>
            </div>
            <p className="resume-meta">{job.location}</p>
            <ul className="resume-bullets">
              {job.bullets.map((bullet) => (
                <Bullet key={bulletKey(bullet)} bullet={bullet} />
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section>
        <h2>Education</h2>
        {resume.education.map((school) => (
          <div key={school.institution} className="resume-entry">
            <div className="resume-entry-head">
              <h3>
                {school.qualification}, {school.institution}
              </h3>
              <span className="resume-dates">{school.date}</span>
            </div>
            {school.location && <p className="resume-meta">{school.location}</p>}
          </div>
        ))}
      </section>

      {/* References are hidden for now; restore this with the data in content/resume.ts.
      <section>
        <h2>References</h2>
        <ul className="resume-skills">
          {resume.references.map((ref) => (
            <li key={ref.email}>
              <strong>{ref.name}</strong>, {ref.title}, {ref.organization} -{" "}
              <a href={`mailto:${ref.email}`}>{ref.email}</a>
            </li>
          ))}
        </ul>
      </section>
      */}
    </article>
  );
}
