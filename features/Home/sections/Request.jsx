import { Form } from "@/components/Form/Form"
import { ButtonToTest } from "@/components/ButtonToTest/ButtonToTest"
import Link from "next/link"
import Image from "next/image"

export function Request() {
    return (
        <section className="request">
            <div className="container">
                <div className="request-text">
                    <p className="title">
                        Готові розпочати шлях<br />
                        до впевненої<br />
                        англійської?
                    </p>

                    <p className="request__subtitle">
                        Пройдіть тест на визначення рівня або залиште
                        заявку — і я допоможу підібрати оптимальний
                        план навчання.
                    </p>

                    <div className="request-row">
                        <Link href="https://t.me/postmortema" className="request-row__card">
                            <Image loading="eager" src="/img/telegram.svg" width={50} height={50} alt="Telegram" className="request-photo" />
                        </Link>

                        <Link href="https://www.instagram.com/tryna_be_patient" className="request-row__card">
                            <Image loading="eager" src="/img/instagram.svg" width={50} height={50} alt="Instagram" className="request-photo" />
                        </Link>

                        <Link href="https://wa.me/380964785183" className="request-row__card">
                            <Image loading="eager" src="/img/whatsapp.svg" width={50} height={50} alt="Whatsapp" className="request-photo" />
                        </Link>
                    </div>

                    <ButtonToTest />
                </div>


                <Form />
            </div>
        </section>
    )
}