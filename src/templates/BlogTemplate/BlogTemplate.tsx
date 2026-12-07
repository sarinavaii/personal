import { t } from "@lib/i18n";
import { getPosts } from "@lib/posts";
import BlogList from "@sections/blog/BlogList";

const BlogTemplate = () => {
    const translate = t("home.blogs");
    const posts = getPosts();

    return (
        <>
            <section className="border-b border-border">
                <div className="container-page py-10 lg:py-14">
                    <p className="eyebrow">{translate("eyebrow")}</p>
                    <h1 className="mt-4 text-4xl font-semibold tracking-[-0.04em] text-strong sm:text-5xl">
                        {translate("page-title")}
                    </h1>
                    <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
                        {translate("description")}
                    </p>
                    <p className="eyebrow mt-8">
                        {String(posts.length).padStart(2, "0")} {translate("count-label")}
                    </p>
                </div>
            </section>

            <BlogList posts={posts} />
        </>
    );
};

export default BlogTemplate;
