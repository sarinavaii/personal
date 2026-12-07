"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { IconArrowUpRight } from "@tabler/icons-react";

import Badge from "@ui/Badge";
import { formatDate, t } from "@lib/i18n";

type Post = {
    slug: string;
    title: string;
    description: string;
    date: string;
    tags: string[];
};

export default function BlogList({ posts }: { posts: Post[] }) {
    const translate = t("home.blogs");
    const [active, setActive] = useState<string>(() => {
        if (typeof window === "undefined") return "all";
        return new URLSearchParams(window.location.search).get("tag") ?? "all";
    });

    const tags = useMemo(() => {
        const counts = new Map<string, number>();
        for (const post of posts) {
            for (const tag of post.tags) counts.set(tag, (counts.get(tag) ?? 0) + 1);
        }
        return [...counts.entries()].sort((a, b) => b[1] - a[1]);
    }, [posts]);

    const filtered = active === "all" ? posts : posts.filter((post) => post.tags.includes(active));

    return (
        <div className="container-page py-12">
            {tags.length > 0 ? (
                <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter by tag">
                    <button
                        type="button"
                        onClick={() => setActive("all")}
                        aria-pressed={active === "all"}
                        className={`inline-flex min-h-[40px] items-center rounded-full border px-3.5 py-1.5 font-mono text-xs uppercase tracking-[0.12em] transition-colors ${
                            active === "all"
                                ? "border-border-strong bg-surface text-strong"
                                : "border-border text-muted hover:border-border-strong hover:text-foreground"
                        }`}
                    >
                        All ({posts.length})
                    </button>
                    {tags.map(([tag, count]) => (
                        <button
                            key={tag}
                            type="button"
                            onClick={() => setActive(tag === active ? "all" : tag)}
                            aria-pressed={active === tag}
                            className={`inline-flex min-h-[40px] items-center rounded-full border px-3.5 py-1.5 font-mono text-xs uppercase tracking-[0.12em] transition-colors ${
                                active === tag
                                    ? "border-border-strong bg-surface text-strong"
                                    : "border-border text-muted hover:border-border-strong hover:text-foreground"
                            }`}
                        >
                            {tag} ({count})
                        </button>
                    ))}
                </div>
            ) : null}

            <p className="eyebrow mb-4" aria-live="polite">
                Showing {String(filtered.length).padStart(2, "0")} of {String(posts.length).padStart(2, "0")}{" "}
                {translate("count-label")}
                {active !== "all" ? ` — ${active}` : null}
            </p>

            <div className="divide-y divide-border border-y border-border">
                {filtered.map((post) => (
                    <Link
                        key={post.slug}
                        href={`/blog/${post.slug}`}
                        className="group flex flex-col gap-3 py-7 transition-colors duration-200 hover:bg-surface/60 sm:flex-row sm:items-start sm:justify-between sm:gap-8 sm:px-3"
                    >
                        <div className="sm:flex sm:gap-8">
                            <time
                                dateTime={post.date}
                                className="block shrink-0 font-mono text-xs uppercase tracking-[0.12em] text-faint sm:w-24 sm:pt-1"
                            >
                                {formatDate(post.date, {
                                    year: "numeric",
                                    month: "short",
                                    day: "2-digit",
                                })}
                            </time>

                            <div className="transition-transform duration-300 group-hover:translate-x-0.5">
                                <div className="flex items-start justify-between gap-4">
                                    <h2 className="text-lg font-medium text-foreground transition-colors group-hover:text-strong">
                                        {post.title}
                                    </h2>
                                    <IconArrowUpRight
                                        size={16}
                                        className="mt-1 shrink-0 text-faint transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground"
                                        aria-hidden
                                    />
                                </div>
                                <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-muted">
                                    {post.description}
                                </p>
                                {post.tags.length > 0 ? (
                                    <div className="mt-3 flex flex-wrap gap-2">
                                        {post.tags.map((tag) => (
                                            <Badge key={tag}>{tag}</Badge>
                                        ))}
                                    </div>
                                ) : null}
                            </div>
                        </div>
                    </Link>
                ))}
            </div>

            {filtered.length === 0 ? (
                <p className="mt-8 text-sm text-muted">
                    No articles tagged “{active}” yet.{" "}
                    <button type="button" onClick={() => setActive("all")} className="text-accent hover:underline">
                        Show all
                    </button>
                </p>
            ) : null}
        </div>
    );
}
