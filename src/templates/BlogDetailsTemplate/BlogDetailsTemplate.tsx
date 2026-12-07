import Link from "next/link";
import { IconArrowLeft, IconChevronRight } from "@tabler/icons-react";

import Badge from "@ui/Badge";
import Prose from "@ui/Prose";
import TableOfContents from "@sections/blog/TableOfContents";
import { formatDate, t } from "@lib/i18n";

type BlogPost = {
    slug: string;
    title: string;
    content: string;
    description: string;
    date: string;
    published: boolean;
    tags: string[];
};

type Props = {
    post: BlogPost;
    prevPost: BlogPost | null;
    nextPost: BlogPost | null;
};

const BlogDetailsTemplate = ({ post, prevPost, nextPost }: Props) => {
    const translate = t("home.blogs");
    const pages = t("pages");
    const words = post.content.replace(/<[^>]*>/g, " ").split(/\s+/).filter(Boolean).length;
    const minutes = Math.max(1, Math.round(words / 200));

    return (
        <article className="container-page py-10 lg:py-16">
            <div className="mx-auto max-w-5xl xl:grid xl:grid-cols-[minmax(0,68ch)_12rem] xl:justify-center xl:gap-12">
                <div className="mx-auto w-full max-w-[68ch] min-w-0">
                <nav
                    aria-label="Breadcrumb"
                    className="flex flex-wrap items-center gap-1.5 font-mono text-xs text-faint"
                >
                    <Link href="/" className="transition-colors hover:text-foreground">
                        {pages("home")}
                    </Link>
                    <IconChevronRight size={12} aria-hidden />
                    <Link href="/blog" className="transition-colors hover:text-foreground">
                        {pages("blog")}
                    </Link>
                    <IconChevronRight size={12} aria-hidden />
                    <span className="truncate text-muted">{post.title}</span>
                </nav>

                <header className="mt-6 border-b border-border pb-8">
                    <h1 className="text-3xl font-semibold leading-tight tracking-[-0.04em] text-strong sm:text-4xl">
                        {post.title}
                    </h1>
                    <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">{post.description}</p>

                    <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-3">
                        <span className="text-sm text-muted">By {`Salar Sari Navaii`}</span>
                        <span className="h-3 w-px bg-border" aria-hidden />
                        <time
                            dateTime={post.date}
                            className="font-mono text-[10px] uppercase tracking-[0.12em] text-faint"
                        >
                            {formatDate(post.date, { year: "numeric", month: "long", day: "numeric" })}
                        </time>
                        <span className="h-3 w-px bg-border" aria-hidden />
                        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-faint">
                            {minutes} min read
                        </span>
                        {post.tags.length > 0 ? (
                            <>
                                <span className="h-3 w-px bg-border" aria-hidden />
                                <div className="flex flex-wrap gap-2">
                                    {post.tags.map((tag) => (
                                        <Link
                                            key={tag}
                                            href={`/blog?tag=${encodeURIComponent(tag)}`}
                                            className="rounded-full transition-colors hover:border-border-strong"
                                        >
                                            <Badge>{tag}</Badge>
                                        </Link>
                                    ))}
                                </div>
                            </>
                        ) : null}
                    </div>
                </header>

                <div className="mt-10">
                    <Prose>{post.content}</Prose>
                </div>

                <nav className="mt-14 grid gap-4 border-t border-border pt-8 sm:grid-cols-2" aria-label="More articles">
                    {prevPost ? (
                        <Link
                            href={`/blog/${prevPost.slug}`}
                            className="group rounded-xl border border-border bg-surface p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-border-strong"
                        >
                            <span className="eyebrow">← {translate("newer")}</span>
                            <span className="mt-2 block text-sm font-medium text-foreground transition-colors group-hover:text-strong">
                                {prevPost.title}
                            </span>
                        </Link>
                    ) : null}

                    {nextPost ? (
                        <Link
                            href={`/blog/${nextPost.slug}`}
                            className="group rounded-xl border border-border bg-surface p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-border-strong sm:text-right"
                        >
                            <span className="eyebrow">{translate("older")} →</span>
                            <span className="mt-2 block text-sm font-medium text-foreground transition-colors group-hover:text-strong">
                                {nextPost.title}
                            </span>
                        </Link>
                    ) : null}
                </nav>

                <div className="mt-8">
                    <Link
                        href="/blog"
                        className="group inline-flex min-h-[44px] items-center gap-2 text-sm text-muted transition-colors hover:text-foreground"
                    >
                        <IconArrowLeft
                            size={14}
                            className="transition-transform duration-300 group-hover:-translate-x-0.5"
                            aria-hidden
                        />
                        {translate("back")}
                    </Link>
                </div>

                <div className="mt-8 rounded-xl border border-border bg-surface p-6 text-center">
                    <p className="text-sm font-medium text-strong">Have a dashboard or front-end problem worth solving?</p>
                    <Link
                        href="/contact"
                        className="mt-3 inline-flex min-h-[44px] items-center gap-2 text-sm text-accent hover:underline"
                    >
                        Get in touch →
                    </Link>
                </div>
                </div>
                <TableOfContents />
            </div>
        </article>
    );
};

export default BlogDetailsTemplate;
