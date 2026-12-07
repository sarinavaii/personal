import Link from "next/link";
import { IconLock, IconWorld } from "@tabler/icons-react";

import type { Project } from "@core/data/PROJECTS";
import ProjectCover from "@ui/ProjectCover";
import { t } from "@lib/i18n";

const ProjectCard = ({ project }: { project: Project }) => {
    const translate = t("project-card");

    return (
        <Link
            href={`/projects/${project.id}`}
            aria-label={`${translate("open-project")}${project.title}`}
            className="group flex flex-col overflow-hidden rounded-xl border border-border bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-border-strong"
        >
            <ProjectCover project={project} />

            <div className="flex flex-1 flex-col p-5">
                <h2 className="text-lg font-semibold text-strong">{project.title}</h2>

                <p className="mt-2 text-sm leading-relaxed text-muted">{project.evidence}</p>

                <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-border pt-4">
                    {project.website ? (
                        <span className="inline-flex items-center gap-1.5 text-xs text-muted transition-colors duration-300 group-hover:text-foreground">
                            <IconWorld size={14} aria-hidden />
                            {translate("live-website")}
                        </span>
                    ) : (
                        <span className="inline-flex items-center gap-1.5 text-xs text-faint">
                            <IconLock size={14} aria-hidden />
                            {translate("private")}
                        </span>
                    )}
                </div>
            </div>
        </Link>
    );
};

export default ProjectCard;
