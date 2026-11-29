import type { Metadata } from "next";

import AboutTemplate from "@templates/AboutTemplate/AboutTemplate";
import { pageMetadata } from "@lib/seo";
import { JsonLd, breadcrumbSchema, graphSchema, profilePageSchema } from "@lib/schema";
import { t } from "@lib/i18n";

export function generateMetadata(): Metadata {
    const titles = t("metadata.titles");
    const translate = t("about");

    return pageMetadata({
        path: "/about",
        title: titles("about"),
        description: translate("meta-description"),
        keywords: translate.raw<string[]>("meta-keywords"),
    });
}

export default function AboutPage() {
    const pages = t("pages");

    return (
        <>
            <JsonLd
                data={graphSchema([
                    profilePageSchema(),
                    breadcrumbSchema([
                        { name: pages("home"), path: "/" },
                        { name: pages("about"), path: "/about" },
                    ]),
                ])}
            />
            <AboutTemplate />
        </>
    );
}
