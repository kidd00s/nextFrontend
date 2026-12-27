import { notFound } from "next/navigation"
import { BlogArticle } from "@/features/BlogArticle/BlogArticle"
import { ArticleGetBySlug } from "@/services/blog.service"

export default async function ArticlePage({ params }) {
    const { slug } = await params
    const article = await ArticleGetBySlug(slug)

    if (!article) notFound()

    return <BlogArticle article={article} />
}