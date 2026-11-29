import Image from 'next/image';
import Link from "next/link";
import max_photo from "../img/max_photo.png"
import telegram from "../img/telegram.svg"
import whatsapp from "../img/whatsapp.svg"
import instagram from "../img/instagram.svg"
import "./about.scss"
import PhotoSwiper from "./swiper.service.js";

export default function About() {

    return (


        <div className="main">
            <section className="about">
                <div className="container">
                    <div className="about-content">
                        <p className="about-content__subtitle"><span className="about-dot"> </span> Онлайн-уроки з будь-якої точки світу</p>
                        <h1 className="about-content__title">Індивідуальні уроки англійської <br /> під ваші цілі</h1>
                        <p className="about-content__text">
                            Філолог-перекладач з 4+ роками досвіду.
                            Допомагаю говорити англійською вільно та
                            впевнено — з індивідуальним планом під ваші цілі.
                        </p>

                        <div className="about-content-btns">
                            <button className="about__test about-btn">Пройти тест на рівень</button>
                            <button className="about__lesson about-btn">Записатися на урок</button>
                        </div>

                        <div className="about-content-row">
                            <div className="about-card">
                                <p className="about-card__number">4+</p>
                                <p className="about-card__text">роки досвіду</p>
                            </div>

                            <div className="about-card">
                                <p className="about-card__number">A1-C2</p>
                                <p className="about-card__text">всі рівні</p>
                            </div>

                            <div className="about-card">
                                <p className="about-card__number">100%</p>
                                <p className="about-card__text">задоволених клієнтів</p>
                            </div>
                        </div>
                    </div>

                    <div className="about-photo-block">
                        <Image src={max_photo} alt="" className="about-photo" />
                    </div>
                </div>
            </section>

            <section className="describe">
                <div className="container">
                    <div className="describe-content">
                        <p className="describe-content__subtitle subtitle-text">ПРО ВИКЛАДАЧА</p>

                        <p className="describe-content__title title-text">Магістр філології, перекладач і викладач</p>

                        <div className="describe-content-box">
                            <p className="describe__card">Google Meet</p>
                            <p className="describe__card">Zoom</p>
                            <p className="describe__card">Microsoft Teams</p>
                            <p className="describe__card">Quizlet</p>
                            <p className="describe__card">Miro</p>
                            <p className="describe__card">Kahoot</p>
                        </div>
                    </div>

                    <div className="describe-text">
                        <p className="describe-text__part">
                            Мене звати Макс, я професійний викладач англійської мови, який
                            допомагає підліткам і дорослим досягати мовних цілей через практичні та
                            цікаві уроки. Маю ступінь магістра з філології за спеціалізацією
                            «англійська та німецька мови, переклад і лінгвістика».
                        </p>

                        <p className="describe-text__part">
                            За останні чотири роки я працював зі студентами різного віку та рівня,
                            допомагаючи покращити говоріння, граматику, словниковий запас,
                            вимову та впевненість у використанні англійської.
                        </p>

                        <p className="describe-text__part">
                            Мій підхід поєднує сучасні комунікативні методики зі структурованою
                            граматичною практикою — розвиваю всі чотири ключові навички:
                            говоріння, аудіювання, читання та письмо, використовуючи інтерактивні
                            платформи для ефективних і живих уроків.
                        </p>
                    </div>
                </div>
            </section>

            <section className="pros">
                <div className="container">
                    <p className="pros-subtitle subtitle-text">ПЕРЕВАГИ</p>

                    <p className="pros-title title-text">Чому варто обрати мене</p>

                    <div className="pros-box">
                        <div className="pros-box-card">
                            <div className="pros-icon orange">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                                    strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                                    <polyline points="14 2 14 8 20 8"></polyline>
                                </svg>
                            </div>

                            <p className="pros-box__title">Індивідуальний план</p>
                            <p className="pros-box__subtitle">
                                Програма під ваші цілі — від нуля до впевненого рівня.
                            </p>
                        </div>

                        <div className="pros-box-card">
                            <div className="pros-icon green">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                                    strokeLinecap="round" strokeLinejoin="round">
                                    <circle cx="12" cy="12" r="10"></circle>
                                    <line x1="12" y1="8" x2="12" y2="16"></line>
                                    <line x1="8" y1="12" x2="16" y2="12"></line>
                                </svg>
                            </div>

                            <p className="pros-box__title">Практична англійська</p>
                            <p className="pros-box__subtitle">
                                Реальні розмовні ситуації замість зубріння правил.
                            </p>
                        </div>

                        <div className="pros-box-card">
                            <div className="pros-icon blue">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                                    strokeLinecap="round" strokeLinejoin="round">
                                    <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
                                    <line x1="8" y1="21" x2="16" y2="21"></line>
                                    <line x1="12" y1="17" x2="12" y2="21"></line>
                                </svg>
                            </div>

                            <p className="pros-box__title">Інтерактивні уроки</p>
                            <p className="pros-box__subtitle">
                                Ігри, квізи та живе спілкування на кожному занятті.
                            </p>
                        </div>

                        <div className="pros-box-card">
                            <div className="pros-icon dark-orange">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
                                    strokeLinecap="round">
                                    <line x1="12" y1="2" x2="12" y2="6"></line>
                                    <line x1="12" y1="18" x2="12" y2="22"></line>
                                    <line x1="4.93" y1="4.93" x2="7.76" y2="7.76"></line>
                                    <line x1="16.24" y1="16.24" x2="19.07" y2="19.07"></line>
                                    <line x1="2" y1="12" x2="6" y2="12"></line>
                                    <line x1="18" y1="12" x2="22" y2="12"></line>
                                    <line x1="4.93" y1="19.07" x2="7.76" y2="16.24"></line>
                                    <line x1="16.24" y1="7.76" x2="19.07" y2="4.93"></line>
                                </svg>
                            </div>

                            <p className="pros-box__title">Сучасні інструменти</p>
                            <p className="pros-box__subtitle">
                                Quizlet, Wordwall, Miro, Kahoot та інші платформи.
                            </p>
                        </div>

                        <div className="pros-box-card">
                            <div className="pros-icon purple">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                                    strokeLinecap="round" strokeLinejoin="round">
                                    <circle cx="12" cy="12" r="10"></circle>
                                    <polyline points="12 6 12 12 16 14"></polyline>
                                </svg>
                            </div>

                            <p className="pros-box__title">Гнучкий графік</p>
                            <p className="pros-box__subtitle">
                                Заняття у зручний для вас час, з будь-якої точки світу.
                            </p>
                        </div>

                        <div className="pros-box-card">
                            <div className="pros-icon cyan">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                                    strokeLinecap="round" strokeLinejoin="round">
                                    <path
                                        d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z">
                                    </path>
                                </svg>
                            </div>

                            <p className="pros-box__title">Підтримка між уроками</p>
                            <p className="pros-box__subtitle">
                                Відповідаю на питання та допомагаю з домашніми завданнями.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="levels">
                <div className="container">
                    <p className="levels__subtitle subtitle-text">ТВІЙ ШЛЯХ</p>

                    <p className="levels__title title-text">Від A1 до впевненого B2</p>

                    <p className="levels__text">
                        Індивідуальний підхід на кожному етапі — з нуля до вільної розмовної
                        англійської
                    </p>

                    <div className="levels-timeline">
                        <div className="levels-step">
                            <p className="levels-step__title">A1</p>
                            <p className="levels-step__subtitle">Початковий</p>
                            <p className="levels-step__text">Перші кроки та база</p>
                        </div>

                        <div className="levels-step">
                            <p className="levels-step__title">A2</p>
                            <p className="levels-step__subtitle">Базовий</p>
                            <p className="levels-step__text">Прості діалоги</p>
                        </div>


                        <div className="levels-step">
                            <p className="levels-step__title">B1</p>
                            <p className="levels-step__subtitle">Середній</p>
                            <p className="levels-step__text">Впевнене спілкування</p>
                        </div>



                        <div className="levels-step">
                            <p className="levels-step__title levels-active">B2</p>
                            <p className="levels-step__subtitle levels-active-subtitle">Впевнений</p>
                            <p className="levels-step__text">Ціль програми</p>
                        </div>


                        <div className="levels-step">
                            <p className="levels-step__title">C1</p>
                            <p className="levels-step__subtitle">Просунутий</p>
                            <p className="levels-step__text">За потреби</p>
                        </div>


                        <div className="levels-step">
                            <p className="levels-step__title">C2</p>
                            <p className="levels-step__subtitle">Досконалий</p>
                            <p className="levels-step__text">Вільне володіння</p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="reviews">
                <div className="container">
                    <p className="reviews__subtitle subtitle-text">ВІДГУКИ</p>

                    <div className="reviews-row">
                        <p className="reviews-row__title title-text">Що кажуть студенти</p>

                        <button className="reviews-row__test">Пройти тест</button>
                    </div>

                    <PhotoSwiper />
                </div>
            </section>

            <section className="request">
                <div className="container">
                    <div className="request-content">
                        <p className="request-content__title title-text">
                            Готові розпочати шлях<br />
                            до впевненої<br />
                            англійської?
                        </p>

                        <p className="request-content__text">
                            Пройдіть тест на визначення рівня або залиште<br />
                            заявку — і я допоможу підібрати оптимальний<br />
                            план навчання.
                        </p>

                        <div className="request-content-row">
                            <Link href="/">
                                <Image src={telegram} alt="Telegram"></Image>
                            </Link>

                            <Link href="/">
                                <Image src={whatsapp} alt="Whatsapp"></Image>
                            </Link>

                            <Link href="/">
                                <Image src={instagram}  alt="Whatsapp"></Image>
                            </Link>
                        </div>

                        <button className="request-content__test">Пройти тест на рівень</button>
                    </div>

                    <form className="request-form">
                        <p className="request-form__title">Швидкий зв'язок</p>
                        <p className="request-form__text">Залиште заявку — я зв'яжуся з вами найближчим часом.</p>

                        <input type="text" className="request-form__name" placeholder="Ваше ім'я" />
                        <input type="text" className="request-form__contact" placeholder="Email або телефон" />
                        <textarea className="request-form__comment" placeholder="Повідомлення"></textarea>
                        <button className="request-form__send">Надіслати заявку</button>
                    </form>
                </div>
            </section>
        </div>


    )
}