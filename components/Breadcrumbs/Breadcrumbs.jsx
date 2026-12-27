import Link from "next/link"
import "./Breadcrumbs.scss"

export function Breadcrumbs({ items }) {
    return (
        <nav aria-label="breadcrumb">
            <ol className="breadcrumbs">
                {items.map((item, index) => (
                    <li key={item.label} className="breadcrumbs__item">
                        {index === items.length - 1
                            ? <span aria-current="page">{item.label}</span>
                            : <Link href={item.href}>{item.label}</Link>}
                    </li>
                ))}
            </ol>
        </nav>
    )
}