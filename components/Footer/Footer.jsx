import Link from "next/link";
import "./Footer.scss"

export function Footer() {
    return (
        <footer className="footer">
            <div className="container footer-container">
                <div className="footer-content">
                    <div className="footer-content__column footer-column-1">
                        <Link href="/" className="footer-logo footer-main logo">Max <span className="logo-dot">.</span></Link>

                        <p className="footer__text">
                            Викладач англіської мови.<br />
                            Індивідуальні уроки для<br />
                            підлітків та дорослих будь-якого рівня.
                        </p>
                    </div>

                    <div className="footer-content__column footer-column-2">
                        <p className="footer-title footer-main">Розділи</p>

                        <div className="footer-box">
                            <Link href="/" className="footer-box__link">Про мене</Link>
                            <Link href="/" className="footer-box__link">Блог</Link>
                            <Link href="/" className="footer-box__link">Контакти</Link>
                        </div>
                    </div>

                    <div className="footer-content__column footer-column-3">
                        <p className="footer-title footer-main">Контакти</p>

                        <div className="footer-box">
                            <Link href="mailto:rirader222@gmail.com" className="footer-box__link">Email</Link>
                            <Link href="https://t.me/postmortema" className="footer-box__link">Telegram</Link>
                            <Link href="https://www.instagram.com/tryna_be_patient" className="footer-box__link">Instagram</Link>
                            <Link href="https://wa.me/380964785183" className="footer-box__link">WhatsApp</Link>
                        </div>
                    </div>
                </div>
                <div className="footer-row">
                    <p className="footer-row__copyright footer-row__text">© Max English Tutor. Усі права захищено.</p>

                    <a href="/" className="footer-row__politics footer-row__text">Політика конфіденційності</a>
                </div>
            </div>
        </footer>
    )
}