'use client'

import Link from "next/link";
import Image from "next/image";
import { useRef } from "react";
import "./Sidebar.scss"

export function Sidebar() {
    const sidebarRef = useRef(null)

    function showSidebar() {
        sidebarRef.current.classList.toggle("show")
    }

    return (
        <aside className="sidebar" ref={sidebarRef}>
            <div className="sidebar-header">
                <Link href="/" className="sidebar-logo logo">Max <span className="logo-dot">.</span></Link>
            </div>

            <ul className="sidebar-navigation">
                <Link href="/" className="sidebar-navigation__link">Про мене</Link>
                <Link href="/" className="sidebar-navigation__link">Блог</Link>
                <Link href="/" className="sidebar-navigation__link">Контакти</Link>
            </ul>

            <div className="sidebar-footer">
                <div className="sidebar-footer-row">
                    <Link href="/" className="sidebar__link">
                        <Image loading="eager" src="/img/telegram.svg" width={50} height={50} alt="Telegram" className="sidebar__photo" />
                    </Link>

                    <Link href="/" className="sidebar__link">
                        <Image loading="eager" src="/img/instagram.svg" width={50} height={50} alt="Instagram" className="sidebar__photo" />
                    </Link>

                    <Link href="/" className="sidebar__link">
                        <Image loading="eager" src="/img/whatsapp.svg" width={50} height={50} alt="Whatsapp" className="sidebar__photo" />
                    </Link>
                </div>

                <p className="sidebar-footer__text">2027  &  Max EngTutor</p>
            </div>

            <button className="sidebar-toggler" onClick={showSidebar}>+</button>
        </aside>
    )
}