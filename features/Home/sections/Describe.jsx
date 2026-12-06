import { ButtonCTA } from "@/components/ButtonCTA/ButtonCTA"
import { ButtonToTest } from "@/components/ButtonToTest/ButtonToTest"

export function Describe() {
    return (
        <section className="describe">
            <div className="container">
                <div className="describe-content">
                    <p className="describe-content__subtitle subtitle">ПРО ВИКЛАДАЧА</p>

                    <p className="describe-content__title title">Магістр філології, перекладач і викладач</p>

                    <div className="describe-content-box">
                        <p className="describe__card">Google Meet</p>
                        <p className="describe__card">Zoom</p>
                        <p className="describe__card">Microsoft Teams</p>
                        <p className="describe__card">Quizlet</p>
                        <p className="describe__card">Miro</p>
                        <p className="describe__card">Kahoot</p>
                    </div>

                    <div className="btns-row">
                        <ButtonCTA />
                        <ButtonToTest />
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
    )
}
