"use client"

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { ButtonCTA } from "../ButtonCTA/ButtonCTA";
import "./Header.scss"

export function Header() {

    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        document.body.style.overflow = isOpen ? "hidden" : "";

        return () => {
            document.body.style.overflow = "";
        };
    }, [isOpen]);


    return (
        <header className="header">
            <div className="container header-container">
                <Link href="/" className="header-logo logo">Max <span className="logo-dot">.</span></Link>

                <nav className="header-nav">
                    <Link href="/" className="header-nav__link">Про мене</Link>
                    <Link href="/blog" className="header-nav__link">Блог</Link>
                    <Link href="/" className="header-nav__link">Контакти</Link>
                </nav>

                <div className="btns-row header-btns-row">
                    <ButtonCTA />
                </div>

                <button
                    type="button"
                    className={`header-burger ${isOpen ? "header-burger--open" : ""}`}
                    onClick={() => setIsOpen(!isOpen)}
                    aria-label={isOpen ? "Закрити меню" : "Відкрити меню"}
                    aria-expanded={isOpen}
                >
                    <span />
                    <span />
                    <span />
                </button>

                <nav className={`header-menu ${isOpen ? "header-menu--open" : ""}`}>
                    <Link href="/" className="header-menu__link" onClick={() => setIsOpen(false)}>
                        Головна
                    </Link>
                    <Link href="/blog" className="header-menu__link" onClick={() => setIsOpen(false)}>
                        Блог
                    </Link>
                    <Link href="/contacts" className="header-menu__link" onClick={() => setIsOpen(false)}>
                        Контакти
                    </Link>
                </nav>
            </div>
        </header>
    )
}