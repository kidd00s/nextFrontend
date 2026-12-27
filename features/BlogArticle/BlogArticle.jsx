import Markdown from "react-markdown"
import Image from "next/image"
import { Breadcrumbs } from "@/components/Breadcrumbs/Breadcrumbs"
import { Form } from "@/components/Form/Form"
import "./BlogArticle.scss"

export function BlogArticle({ article }) {
    return (
        <div className="blog-article">
            <div className="container">
                <div className="article-banner">
                    <div className="article-banner__breadcrumbs">
                        <Breadcrumbs
                            items={[
                                { label: "Головна", href: "/" },
                                { label: "Блог", href: "/blog" },
                                { label: article.title },
                            ]}
                        />
                    </div>

                    <div className="article-banner-box">
                        <h2 className="article-banner__title">{article.title}</h2>

                        <Image className="article-banner__img" width={300} height={300} src={`/img/figure_${(parseInt(article._id.slice(-4), 16) % 6) + 1}.png`} alt="" loading="eager" />
                    </div>

                    <div className="article-banner-row">
                        <p className="article-banner__logo logo">Max <span className="logo-dot">.</span></p>

                        <ul className="article-info">
                            <li className="article-footer__date">{
                                new Date(article.createdAt).toLocaleDateString("uk-UA", {
                                    month: "long",
                                    year: "numeric",
                                })}
                            </li>

                            <li className="article-footer__time">{
                                Math.ceil(article.timeToRead / 60)
                            } хв читання</li>
                        </ul>
                    </div>
                </div>

                <article className="article-body">
                    <h1 className="article-body__title">{article.title}</h1>

                    <div className="article-body__content">
                        <Markdown
                            components={{
                                h1: ({ children }) => <h2>{children}</h2>,
                            }}
                        >
                            {article.content}
                        </Markdown>
                    </div>
                </article>

                <div className="article-form">
                    <div className="article-form-content">
                        <p className="article-form__title title">
                            Почни вивчення англійської прямо зараз
                        </p>

                        <p className="article-form__subtitle">
                            Залиш заявку або напиши мені
                        </p>

                        {/* contact btn */}
                    </div>

                    <Form />
                </div>
            </div>
        </div >
    )
}