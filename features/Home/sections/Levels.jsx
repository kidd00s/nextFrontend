import { ButtonCTA } from "@/components/ButtonCTA/ButtonCTA"

export function Levels() {
    return (
        <section className="levels">
            <div className="container">
                <p className="subtitle">ТВІЙ ШЛЯХ</p>

                <p className="title levels__title">Від A1 до впевненого B2</p>

                <p className="levels__text text">
                    Індивідуальний підхід на кожному етапі — з нуля до вільної розмовної
                    англійської.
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

                <div className="btns-row">
                    <ButtonCTA />
                </div>
            </div>
        </section>
    )
}