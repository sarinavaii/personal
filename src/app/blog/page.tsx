import type { Metadata } from "next";
import { t } from "@lib/i18n";
import BlogTemplate from "@templates/BlogTemplate/BlogTemplate";
import { pageMetadata } from "@lib/seo";

export function generateMetadata(): Metadata {
    const titles = t("metadata.titles");
    const descriptions = t("metadata.pages");

    return pageMetadata({ path: "/blog", title: titles("blog"), description: descriptions("blog") });
}

export default function BlogPage() {
    return <BlogTemplate />;
}
