"use client";

import { useEffect, useState } from "react";

type Heading = { id: string; text: string; level: number };

function slugify(text: string) {
    return text
        .toLowerCase()
        .replace(/[^a-z0-9\s-]/g, "")
        .trim()
        .replace(/\s+/g, "-")
        .slice(0, 80);
}

export default function TableOfContents() {
    const [headings, setHeadings] = useState<Heading[]>([]);

    useEffect(() => {
        const raf = requestAnimationFrame(() => {
            const article = document.querySelector(".prose-vercel");
            if (!article) return;
            const nodes = Array.from(article.querySelectorAll("h2, h3")) as HTMLHeadingElement[];
            if (nodes.length < 3) return;
        const seen = new Set<string>();
        const items = nodes.map((node) => {
            let id = node.id;
            if (!id) {
                id = slugify(node.textContent ?? "section");
                let candidate = id;
                let i = 2;
                while (seen.has(candidate) || document.getElementById(candidate)) {
                    candidate = `${id}-${i++}`;
                }
                id = candidate;
                node.id = id;
                node.style.scrollMarginTop = "6rem";
            }
            seen.add(id);
            return { id, text: node.textContent ?? "", level: node.tagName === "H3" ? 3 : 2 };
        });
        setHeadings(items);
        });
        return () => cancelAnimationFrame(raf);
    }, []);

    if (headings.length === 0) return null;

    return (
        <nav aria-label="On this page" className="hidden xl:block">
            <div className="sticky top-24 max-h-[70vh] overflow-auto rounded-xl border border-border bg-surface p-5">
                <p className="eyebrow">On this page</p>
                <ul className="mt-4 flex flex-col gap-2.5">
                    {headings.map((heading) => (
                        <li key={heading.id} className={heading.level === 3 ? "pl-4" : undefined}>
                            <a
                                href={`#${heading.id}`}
                                className="block text-[13px] leading-snug text-muted transition-colors hover:text-foreground"
                            >
                                {heading.text}
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </nav>
    );
}
