import { ChevronDown, Code, ExternalLink } from "lucide-react";

export type ProjectCardProps = {
  title: string;
  subtitle?: string;
  description: string;
  technologies: string[];
  github?: string;
  demo?: string;
};

export default function ProjectCard({
  title,
  subtitle,
  description,
  technologies,
  github,
  demo,
}: ProjectCardProps) {
  return (
    <details className="group rounded px-4 py-3 transition-colors hover:bg-black/2">
      <summary className="flex cursor-pointer list-none flex-col gap-3 marker:hidden">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="font-bold text-zinc-900 group-hover:underline">
              {title}
            </h3>
            {subtitle && <p className="text-muted mt-0.5">{subtitle}</p>}
          </div>
          <div className="mt-1 flex shrink-0 items-center gap-4">
            <ChevronDown className="h-4 w-4 text-zinc-500 transition-transform group-open:rotate-180" />
          </div>
        </div>
      </summary>

      <div className="mt-3 space-y-4 border-t border-black/10 pt-3">
        <p className="text-body text-sm">{description}</p>

        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 pt-1">
          <ul className="flex flex-wrap gap-2">
            {technologies.map((tech) => (
              <li key={tech} className="tag">
                {tech}
              </li>
            ))}
          </ul>

          {(github || demo) && (
            <div className="flex items-center gap-4">
              {github && (
                <a
                  href={github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm lowercase text-zinc-500 transition-colors hover:text-accent"
                >
                  <Code className="h-4 w-4" />
                  view code
                </a>
              )}
              {demo && (
                <a
                  href={demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm lowercase text-zinc-500 transition-colors hover:text-accent"
                >
                  <ExternalLink className="h-4 w-4" />
                  live demo
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </details>
  );
}
