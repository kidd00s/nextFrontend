import Link from "next/link"
import Image from "next/image"
import { ButtonToTest } from "../ButtonToTest/ButtonToTest"

import "./Form.scss"

export function Form() {
    return (
        <div className="form">
            <div className="form-text">
                <p className="form__title title">
                    Готові розпочати шлях<br />
                    до впевненої<br />
                    англійської?
                </p>

                <p className="form__subtitle">
                    Пройдіть тест на визначення рівня або залиште
                    заявку — і я допоможу підібрати оптимальний
                    план навчання.
                </p>

                <div className="form-row">
                    <Link href="/" className="form-row__card">
                        <Image loading="eager" src="/img/telegram.svg" width={50} height={50} alt="Telegram" className="form-photo" />
                    </Link>

                    <Link href="/" className="form-row__card">
                        <Image loading="eager" src="/img/instagram.svg" width={50} height={50} alt="Instagram" className="form-photo" />
                    </Link>

                    <Link href="/" className="form-row__card">
                        <Image loading="eager" src="/img/whatsapp.svg" width={50} height={50} alt="Whatsapp" className="form-photo" />
                    </Link>
                </div>

                <ButtonToTest />
            </div>


            <form action="" className="form-content">

                <div className="form-content-text">
                    <p className="form-content__title">Швидкий зв'язок</p>
                    <p className="form-content__subtitle">Залиште заявку — я зв'яжуся з вами найближчим часом.</p>
                </div>

                <div className="form-content-box">
                    <input type="text" className="form__input" placeholder="Ваше ім'я" />
                    <input type="text" className="form__input" placeholder="Email або телефон" />
                    <textarea name="" id="" className="form__message" placeholder="Повідомлення" ></textarea>
                </div>

                <button className="form-content__send">Надіслати заявку</button>
            </form>
        </div>
    )
}