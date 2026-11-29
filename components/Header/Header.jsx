import Link from "next/link";
import "./Header.scss"

export function Header() {
    return (
        <header className="header">
            <div className="container header-container">
                <Link href="/" className="header-logo logo">Max <span className="logo-dot">.</span></Link>
                <nav className="header-nav">
                    <Link href="/" className="header-nav__link">Про мене</Link>
                    <Link href="/about" className="header-nav__link">Блог</Link>
                    <Link href="/about" className="header-nav__link">Контакти</Link>
                </nav>

                <button className="header-test">Пройти тест</button>
            </div>
        </header>
    )
}