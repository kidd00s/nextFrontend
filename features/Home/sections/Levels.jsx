import { ButtonCTA } from "@/components/ButtonCTA/ButtonCTA"

export function Levels() {
    return (
        <section className="levels">
            <div className="container">
                <div className="levels-content">
                    <p className="subtitle">ТВІЙ ШЛЯХ</p>

                    <p className="title levels__title">Від A1 до впевненого B2</p>

                    <p className="levels__text text">
                        Індивідуальний підхід на кожному етапі — з нуля до вільної розмовної
                        англійської.
                    </p>
                    <div className="btns-row">
                        <ButtonCTA />
                    </div>
                </div>

                <div className="levels-timeline">
                    <div className="levels-step">
                        <p className="levels-step__level">A1</p>
                        <div className="levels-description">
                            <p className="levels-step__title">Початковий</p>
                            <p className="levels-step__subtitle">Перші кроки та база</p>
                        </div>
                    </div>

                    <div className="levels-step">
                        <p className="levels-step__level">A2</p>
                        <div className="levels-description">
                            <p className="levels-step__title">Базовий</p>
                            <p className="levels-step__subtitle">Прості діалоги</p>
                        </div>
                    </div>

                    <div className="levels-step">
                        <p className="levels-step__level">B1</p>
                        <div className="levels-description">
                            <p className="levels-step__title">Середній</p>
                            <p className="levels-step__subtitle">Впевнене спілкування</p>
                        </div>
                    </div>

                    <div className="levels-step">
                        <p className="levels-step__level levels-active">B2</p>
                        <div className="levels-description">
                            <p className="levels-step__title levels-active-subtitle">Впевнений</p>
                            <p className="levels-step__subtitle">Ціль програми</p>
                        </div>
                    </div>

                    <div className="levels-step">
                        <p className="levels-step__level">C1</p>
                        <div className="levels-description">
                            <p className="levels-step__title">Просунутий</p>
                            <p className="levels-step__subtitle">За потреби</p>
                        </div>
                    </div>

                </div>

            </div>
        </section >
    )
}