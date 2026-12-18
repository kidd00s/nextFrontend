import Image from "next/image"
import { ButtonCTA } from "@/components/ButtonCTA/ButtonCTA"
import { ButtonToTest } from "@/components/ButtonToTest/ButtonToTest"

export function About() {
    return (
        <section className="about">
            <div className="container">
                <div className="about-content">
                    <p className="about-content__subtitle"><span className="about-dot"> </span> Онлайн-уроки з будь-якої точки світу</p>
                    <h1 className="about-content__title">Індивідуальні уроки англійської <br /> під ваші цілі</h1>
                    <p className="about-content__text text">
                        Філолог-перекладач з 4+ роками досвіду.
                        Допомагаю говорити англійською вільно та
                        впевнено — з індивідуальним планом під ваші цілі.
                    </p>

                    <div className="btns-row">
                        <ButtonCTA />
                        <ButtonToTest />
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
                    <Image
                        src="/img/max_photo.png"
                        width={800}
                        height={1000}
                        sizes="(min-width: 900px) 560px, 360px"
                        priority
                        alt="Max, викладач англійської"
                        className="about-photo"
                    />
                </div>
            </div>
        </section>
    )
}