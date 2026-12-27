import { Blog } from "@/features/Blog/Blog";
import { ArticlesGetAll } from "@/services/blog.service";

export default async function BlogPage() {
    const allArticles = await ArticlesGetAll()

    return <Blog allArticles={allArticles} />
}