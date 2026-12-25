import { RESUME_DATA } from '../data/resume';

/**
 * Clean ATS-friendly single-page resume rendered exclusively when printing
 * or saving as PDF from the browser (Ctrl+P / Print button).
 */
export function PrintResume() {
  return (
    <div className="print-only-resume text-[10.5pt] leading-[1.35] text-black">
      {/* Header */}
      <header className="mb-3.5 text-center">
        <h1 className="text-[20pt] font-bold tracking-tight text-black">
          {RESUME_DATA.name}
        </h1>
        <p className="mt-1 text-[9.5pt] text-neutral-800">
          {RESUME_DATA.location} | {RESUME_DATA.phone} | {RESUME_DATA.email}
        </p>
        <p className="mt-0.5 text-[9.5pt] text-blue-800 underline">
          <span>{RESUME_DATA.linkedinLabel}</span>
          <span className="mx-1.5 text-neutral-500 no-underline">|</span>
          <span>{RESUME_DATA.githubLabel}</span>
        </p>
      </header>

      {/* Summary */}
      <section className="mb-3">
        <h2 className="border-b border-black pb-0.5 text-[10pt] font-bold uppercase tracking-wide">
          Summary
        </h2>
        <p className="mt-1.5 text-[9.5pt]">{RESUME_DATA.summary}</p>
      </section>

      {/* Education */}
      <section className="mb-3">
        <h2 className="border-b border-black pb-0.5 text-[10pt] font-bold uppercase tracking-wide">
          Education
        </h2>
        {RESUME_DATA.education.map((edu) => (
          <div key={edu.institution} className="mt-1.5 text-[9.5pt]">
            <div className="flex items-baseline justify-between font-bold">
              <span>{edu.institution}</span>
              <span>{edu.period}</span>
            </div>
            <div className="flex items-baseline justify-between">
              <span>
                {edu.degree} — {edu.affiliation}
              </span>
              <span className="font-semibold">{edu.score}</span>
            </div>
          </div>
        ))}
      </section>

      {/* Projects */}
      <section className="mb-3">
        <h2 className="border-b border-black pb-0.5 text-[10pt] font-bold uppercase tracking-wide">
          Projects
        </h2>
        <div className="mt-1.5 space-y-2">
          {RESUME_DATA.projects.map((project) => (
            <div key={project.id} className="text-[9.5pt]">
              <div className="flex items-baseline justify-between gap-2">
                <div>
                  <span className="font-bold">
                    {project.title} – {project.subtitle}
                  </span>
                  <span className="text-neutral-700">
                    {' '}
                    | {project.stack.join(', ')}
                  </span>
                </div>
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    className="shrink-0 text-blue-800 underline"
                  >
                    Live Demo
                  </a>
                ) : null}
              </div>
              <ul className="mt-1 list-disc space-y-0.5 pl-5">
                {project.highlights.map((bullet, idx) => (
                  <li key={idx}>{bullet}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section className="mb-3">
        <h2 className="border-b border-black pb-0.5 text-[10pt] font-bold uppercase tracking-wide">
          Experience
        </h2>
        {RESUME_DATA.experience.map((exp) => (
          <div key={exp.company} className="mt-1.5 text-[9.5pt]">
            <div className="flex items-baseline justify-between">
              <span>
                <span className="font-bold">{exp.role}</span> | {exp.company}
              </span>
              <span>{exp.period}</span>
            </div>
            <ul className="mt-1 list-disc space-y-0.5 pl-5">
              {exp.bullets.map((bullet, idx) => (
                <li key={idx}>{bullet}</li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      {/* Technical Skills */}
      <section className="mb-3">
        <h2 className="border-b border-black pb-0.5 text-[10pt] font-bold uppercase tracking-wide">
          Technical Skills
        </h2>
        <div className="mt-1.5 space-y-0.5 text-[9.5pt]">
          {RESUME_DATA.skillGroups.map((group) => (
            <p key={group.category}>
              <span className="font-bold">{group.category}:</span> {group.items.join(', ')}
            </p>
          ))}
        </div>
      </section>

      {/* Achievements */}
      <section className="mb-3">
        <h2 className="border-b border-black pb-0.5 text-[10pt] font-bold uppercase tracking-wide">
          Achievements
        </h2>
        <ul className="mt-1.5 list-disc space-y-0.5 pl-5 text-[9.5pt]">
          {RESUME_DATA.achievements.map((item) => (
            <li key={item.title}>
              {item.title} — {item.detail}
            </li>
          ))}
        </ul>
      </section>

      {/* Leadership */}
      <section>
        <h2 className="border-b border-black pb-0.5 text-[10pt] font-bold uppercase tracking-wide">
          Leadership &amp; Responsibilities
        </h2>
        <ul className="mt-1.5 list-disc space-y-0.5 pl-5 text-[9.5pt]">
          {RESUME_DATA.leadership.map((item) => (
            <li key={item.role + item.org}>{item.detail}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}
