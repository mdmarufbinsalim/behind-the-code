/* eslint-disable @next/next/no-img-element -- a lazy-loaded image can miss the print */
import { Figtree } from "next/font/google";
import { content as resume } from "@content/resume-k7qx";
import { Bullet, bulletKey } from "./Bullet";
import { LinkMark } from "./LinkMark";
import "./k7qx.css";

const figtree = Figtree({ subsets: ["latin", "latin-ext"], style: ["normal", "italic"] });

function Tools({ items }: { items?: string[] }) {
  if (!items?.length) return null;
  return (
    <p className="k7qx-tools">
      <strong>Tools:</strong> <em>{items.join(", ")}</em>
    </p>
  );
}

/**
 * Two A4 pages: a large header with an optional photo, ruled sections, education
 * in columns, then experience, skills and projects. Still real text in reading
 * order, so it stays parseable.
 */
export function TemplateK7qx() {
  return (
    <article className={`k7qx ${figtree.className}`}>
      <header className="k7qx-head">
        <div>
          <h1>{resume.name}</h1>
          <p className="k7qx-headline">{resume.headline}</p>
          <p className="k7qx-contact">
            <span>{resume.phone}</span>
            <a href={`mailto:${resume.email}`}>{resume.email}</a>
            <span>{resume.location}</span>
          </p>
          <p className="k7qx-contact">
            {resume.links.map((link) => (
              <span key={link.href}>
                <LinkMark kind={link.kind} />
                <a href={link.href}>{link.label}</a>
              </span>
            ))}
          </p>
        </div>
        {resume.photo && <img className="k7qx-photo" src={resume.photo} alt={resume.name} />}
      </header>

      <section>
        <h2>Professional Summary</h2>
        <p className="k7qx-summary">{resume.summary}</p>
        <p className="k7qx-summary">
          <strong>Keywords:</strong> {resume.keywords.join(" \u2022 ")}
        </p>
      </section>

      <section>
        <h2>Education</h2>
        <div className="k7qx-education">
          {resume.education.map((school) => (
            <div key={school.institution}>
              <p className="k7qx-school">
                <span>{school.institution}</span>
                <span>{school.date}</span>
              </p>
              <p>{[school.qualification, school.location].filter(Boolean).join(", ")}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2>Professional Experience</h2>
        {resume.experience.map((job) => (
          <div key={`${job.company}-${job.start}`} className="k7qx-job">
            <div className="k7qx-job-head">
              <h3>{job.company}</h3>
              <span>
                {job.start} - {job.end}
              </span>
            </div>
            <p className="k7qx-role">
              <strong>{job.role}</strong> | <em>{job.location}</em>
            </p>
            <ul className="k7qx-bullets">
              {job.bullets.map((bullet) => (
                <Bullet key={bulletKey(bullet)} bullet={bullet} />
              ))}
            </ul>
            <Tools items={job.tools} />
          </div>
        ))}
      </section>

      <section>
        <h2>Skills</h2>
        <ul className="k7qx-bullets k7qx-skills">
          {resume.skills.map((skill) => (
            <li key={skill.group}>
              <span className="resume-bullet-mark">{"\u2022 "}</span>
              <strong>{skill.group}:</strong> {skill.items.join(", ")}
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2>Projects</h2>
        {resume.projects.map((project) => (
          <div key={project.href} className="k7qx-project">
            <h3>
              <span className="resume-bullet-mark">{"\u2022 "}</span>
              <a href={project.href}>
                {project.name} - {project.tagline}
              </a>
              {project.role && <span className="k7qx-project-role"> | {project.role}</span>}
            </h3>
            <div>
              <p>
                <em>{project.description}</em>
              </p>
              {project.highlights && (
                <ul className="k7qx-highlights">
                  {project.highlights.map((highlight) => (
                    <Bullet key={highlight} bullet={highlight} />
                  ))}
                </ul>
              )}
              <Tools items={project.tools} />
            </div>
          </div>
        ))}
      </section>

      <section>
        <h2>Achievements</h2>
        {resume.achievements.map((achievement) => (
          <div key={achievement.title} className="k7qx-project">
            <h3>
              <span className="resume-bullet-mark">{"\u2022 "}</span>
              {achievement.title}
              <span className="k7qx-project-role"> | {achievement.context}</span>
            </h3>
            <div>
              <p>
                <em>{achievement.description}</em>
              </p>
              <ul className="k7qx-highlights">
                {achievement.highlights.map((highlight) => (
                  <Bullet key={highlight} bullet={highlight} />
                ))}
              </ul>
              <Tools items={achievement.tools} />
            </div>
          </div>
        ))}
      </section>
    </article>
  );
}
