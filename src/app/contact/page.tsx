import type { Metadata } from "next";
import { t } from "@lib/i18n";
import ContactTemplate from "@templates/ContactTemplate/ContactTemplate";
import { pageMetadata } from "@lib/seo";

export function generateMetadata(): Metadata {
    const titles = t("metadata.titles");
    const descriptions = t("metadata.pages");

    return pageMetadata({ path: "/contact", title: titles("contact"), description: descriptions("contact") });
}

export default function ContactPage() {
    return <ContactTemplate />;
}
