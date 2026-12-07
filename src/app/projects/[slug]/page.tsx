import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { PROJECTS, PROJECTS_NEWEST_FIRST } from "@core/data/PROJECTS";
import ProjectDetailsTemplate from "@templates/ProjectDetailsTemplate/ProjectDetailsTemplate";
import { pageMetadata } from "@lib/seo";
import { JsonLd, breadcrumbSchema, graphSchema } from "@lib/schema";
import { t } from "@lib/i18n";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
    return PROJECTS.map((project) => ({ slug: project.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const project = PROJECTS.find((item) => item.id === slug);

    if (!project) {
        return {};
    }

    return pageMetadata({
        path: `/projects/${project.id}`,
        title: project.title,
        description: project.evidence,
    });
}

export default async function ProjectPage({ params }: Props) {
    const { slug } = await params;

    const project = PROJECTS.find((item) => item.id === slug);

    if (!project) {
        notFound();
    }

    // PROJECTS_NEWEST_FIRST is the display order everywhere, so prev/next cycle
    // through it — neighbours wrap around at the ends.
    const order = PROJECTS_NEWEST_FIRST;
    const index = order.findIndex((item) => item.id === project.id);
    const nextProject = order[(index + 1) % order.length];
    const prevProject = order[(index - 1 + order.length) % order.length];

    const translate = t();

    return (
        <>
            <JsonLd
                data={graphSchema([
                    breadcrumbSchema([
                        { name: translate("pages.home"), path: "/" },
                        { name: translate("pages.projects"), path: "/projects" },
                        { name: project.title, path: `/projects/${project.id}` },
                    ]),
                ])}
            />
            <ProjectDetailsTemplate project={project} nextProject={nextProject} prevProject={prevProject} />
        </>
    );
}
