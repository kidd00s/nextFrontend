"use client"

import Link from "next/link"
import Image from "next/image"
import { Breadcrumbs } from "@/components/Breadcrumbs/Breadcrumbs"
import { useState } from "react"
import "./Blog.scss"

export function cleanText(text) {
    return text
        .replace(/[*_#`>]/g, "")
        .replace(/\s+/g, " ")
        .trim()
}

function getExcerpt(content, length = 150) {
    const plain = cleanText(content)

    return plain.length > length ? plain.slice(0, length).trimEnd() + "…" : plain
}

export function Blog({ allArticles }) {
    const newestArticle = allArticles[0]

    return (
        <section className="blog-page">
            <div className="blog-page-content">
                <div className="container">
                    <Breadcrumbs
                        items={[
                            { label: "Головна", href: "/" },
                            { label: "Блог", href: "/blog" }
                        ]}
                    />

                    <h1 className="blog-page__title">Блог про вивчення англійської мови</h1>

                    <p className="blog-page__subtitle">
                        Практичні поради для тих, хто вчить англійську: як розібратися з граматикою, поповнити словниковий
                        запас, покращити вимову та подолати мовний бар'єр. Простими словами від вашого репетитора.
                    </p>
                </div>
            </div>

            <ul className="blog-page-list">
                <div className="container">
                    {allArticles.map((article) => (
                        <li key={article._id} className="blog-page__item">
                            <Link className="blog-link" href={`/blog/${article.slug}`}>
                                <article className="blog-card">
                                    <div className="blog-banner">
                                        <div className="blog-box">
                                            <h2 className="blog-banner__title">{article.title}</h2>

                                            <Image className="blog-banner__img" width={300} height={200} src={`/img/figure_${(parseInt(article._id.slice(-4), 16) % 6) + 1}.png`} alt="" loading="eager" />
                                        </div>

                                        <p className="blog-banner__logo logo">Max <span className="logo-dot">.</span></p>
                                    </div>

                                    <div className="blog-content">
                                        <h2 className="blog-card__title">{article.title}</h2>
                                        <p className="blog-card__text">
                                            {getExcerpt(article.description)}
                                        </p>


                                        <div className="blog-footer">
                                            <p className="blog-footer__date">{
                                                new Date(article.createdAt).toLocaleDateString("uk-UA", {
                                                    month: "long",
                                                    year: "numeric",
                                                })}
                                            </p>

                                            <p className="blog-footer__time">{
                                                Math.ceil(article.timeToRead / 60)
                                            } хв</p>
                                        </div>
                                    </div>
                                </article>
                            </Link>
                        </li>
                    ))}
                </div>
            </ul>

        </section>
    )
}