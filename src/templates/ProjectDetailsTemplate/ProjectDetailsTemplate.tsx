import Link from "next/link";
import { IconArrowLeft, IconArrowUpRight, IconChevronRight } from "@tabler/icons-react";

import ButtonLink from "@ui/ButtonLink";
import type { Project } from "@core/data/PROJECTS";
import ProjectScreenshots from "./ProjectScreenshots";
import { t } from "@lib/i18n";

type Props = {
    project: Project;
    prevProject: Project;
    nextProject: Project;
};

const ProjectDetailsTemplate = ({ project, prevProject, nextProject }: Props) => {
    const details = t("project-details");
    const pages = t("pages");

    return (
        <article className="container-page py-10 lg:py-16">
            <div className="mx-auto max-w-3xl">
                <nav
                    aria-label="Breadcrumb"
                    className="flex flex-wrap items-center gap-1.5 font-mono text-xs text-faint"
                >
                    <Link href="/" className="transition-colors hover:text-foreground">
                        {pages("home")}
                    </Link>
                    <IconChevronRight size={12} aria-hidden />
                    <Link href="/projects" className="transition-colors hover:text-foreground">
                        {pages("projects")}
                    </Link>
                    <IconChevronRight size={12} aria-hidden />
                    <span className="truncate text-muted">{project.title}</span>
                </nav>

                <header className="mt-6 border-b border-border pb-8">
                    <h1 className="text-3xl font-semibold leading-tight tracking-[-0.04em] text-strong sm:text-4xl">
                        {project.title}
                    </h1>

                    <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[11px] uppercase tracking-[0.12em] text-faint">
                        <span>{project.category}</span>
                        {project.period ? (
                            <>
                                <span className="h-3 w-px bg-border" aria-hidden />
                                <span>{project.period}</span>
                            </>
                        ) : null}
                    </div>

                    <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">{project.description}</p>
                </header>

                {project.role || project.stack?.length ? (
                    <dl className="mt-8 grid gap-x-8 gap-y-5 border-b border-border pb-8 sm:grid-cols-2">
                        {project.role ? (
                            <div>
                                <dt className="eyebrow">{details("role-label")}</dt>
                                <dd className="mt-1.5 text-sm text-foreground">{project.role}</dd>
                            </div>
                        ) : null}
                        {project.stack?.length ? (
                            <div>
                                <dt className="eyebrow">{details("stack-label")}</dt>
                                <dd className="mt-1.5 flex flex-wrap gap-2">
                                    {project.stack.map((tech) => (
                                        <span
                                            key={tech}
                                            className="rounded-md border border-border px-2 py-0.5 font-mono text-[11px] text-muted"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </dd>
                            </div>
                        ) : null}
                    </dl>
                ) : null}

                {project.outcomes?.length ? (
                    <section className="mt-10">
                        <h2 className="eyebrow">{details("outcomes-label")}</h2>
                        <ol className="mt-5 border-t border-border">
                            {project.outcomes.map((outcome, index) => (
                                <li key={outcome} className="flex gap-5 border-b border-border py-4">
                                    <span
                                        aria-hidden
                                        className="mt-0.5 shrink-0 font-mono text-[11px] tracking-[0.14em] text-faint"
                                    >
                                        {String(index + 1).padStart(2, "0")}
                                    </span>
                                    <p className="text-sm leading-relaxed text-muted">{outcome}</p>
                                </li>
                            ))}
                        </ol>
                    </section>
                ) : null}

                {project.gallery.length > 0 ? (
                    <section className="mt-10">
                        <h2 className="eyebrow">{details("screenshots-label")}</h2>
                        <div className="mt-5">
                            <ProjectScreenshots project={project} />
                        </div>
                    </section>
                ) : null}

                <div className="mt-12 flex flex-wrap items-center gap-4 border-t border-border pt-8">
                    {project.website ? (
                        <ButtonLink href={project.website} external>
                            {details("visit-site")}
                            <IconArrowUpRight size={16} aria-hidden />
                        </ButtonLink>
                    ) : (
                        <p className="text-sm text-faint">{details("private-note")}</p>
                    )}
                </div>

                <nav
                    className="mt-14 grid gap-4 border-t border-border pt-8 sm:grid-cols-2"
                    aria-label={details("next-project")}
                >
                    <Link
                        href={`/projects/${prevProject.id}`}
                        className="group rounded-xl border border-border bg-surface p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-border-strong"
                    >
                        <span className="eyebrow">← {details("prev-project")}</span>
                        <span className="mt-2 block text-sm font-medium text-foreground transition-colors group-hover:text-strong">
                            {prevProject.title}
                        </span>
                    </Link>

                    <Link
                        href={`/projects/${nextProject.id}`}
                        className="group rounded-xl border border-border bg-surface p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-border-strong sm:text-right"
                    >
                        <span className="eyebrow">{details("next-project")} →</span>
                        <span className="mt-2 block text-sm font-medium text-foreground transition-colors group-hover:text-strong">
                            {nextProject.title}
                        </span>
                    </Link>
                </nav>

                <div className="mt-8">
                    <Link
                        href="/projects"
                        className="group inline-flex min-h-[44px] items-center gap-2 text-sm text-muted transition-colors hover:text-foreground"
                    >
                        <IconArrowLeft
                            size={14}
                            className="transition-transform duration-300 group-hover:-translate-x-0.5"
                            aria-hidden
                        />
                        {details("back")}
                    </Link>
                </div>
            </div>
        </article>
    );
};

export default ProjectDetailsTemplate;
