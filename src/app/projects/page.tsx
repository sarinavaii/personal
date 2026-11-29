import type { Metadata } from "next";
import { t } from "@lib/i18n";
import ProjectsTemplate from "@templates/ProjectsTemplate/ProjectsTemplate";
import { pageMetadata } from "@lib/seo";

export function generateMetadata(): Metadata {
    const titles = t("metadata.titles");
    const descriptions = t("metadata.pages");

    return pageMetadata({ path: "/projects", title: titles("projects"), description: descriptions("projects") });
}

export default function ProjectsPage() {
    return <ProjectsTemplate />;
}
