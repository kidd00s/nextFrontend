import Link from "next/link";
import { ButtonCTA } from "../ButtonCTA/ButtonCTA";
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

                <div className="btns-row header-btns-row">
                    <ButtonCTA />
                </div>
            </div>
        </header>
    )
}