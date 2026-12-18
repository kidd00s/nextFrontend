import Link from "next/link"
import Image from "next/image"
import { ButtonToTest } from "../ButtonToTest/ButtonToTest"

import "./Form.scss"

export function Form() {
    return (

        <form action="" className="form">
            <p className="form__title">Швидкий зв'язок</p>
            <p className="form__subtitle">Залиште заявку — я зв'яжуся з вами найближчим часом.</p>

            <input type="text" className="form__input" placeholder="Ваше ім'я" />
            <input type="text" className="form__input" placeholder="Email або телефон" />
            <textarea name="" id="" className="form__message" placeholder="Повідомлення" ></textarea>
            <button className="form__send">Надіслати заявку</button>
        </form>
    )
}