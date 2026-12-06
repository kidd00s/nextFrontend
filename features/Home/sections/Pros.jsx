import { ButtonCTA } from "@/components/ButtonCTA/ButtonCTA";
import { ButtonToTest } from "@/components/ButtonToTest/ButtonToTest";

export function Pros() {
    return (
        <section className="pros">
            <div className="container">
                <p className="subtitle">ПЕРЕВАГИ</p>
                <p className="pros__title title">Чому варто обрати мене</p>
                <div className="pros-box">
                    <div className="pros-box-card">
                        <svg className="pros-box__icon pros-box__icon--plan" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
                            <path d="M14 3v5h5" />
                        </svg>

                        <p className="pros-box__title">Індивідуальний план</p>

                        <p className="pros-box__subtitle">
                            Програма під ваші цілі — від нуля до
                            впевненого рівня.
                        </p>
                    </div>

                    <div className="pros-box-card">
                        <svg className="pros-box__icon pros-box__icon--practice" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <circle cx="12" cy="12" r="9" />
                            <path d="M12 8v8M8 12h8" />
                        </svg>

                        <p className="pros-box__title">Індивідуальний план</p>

                        <p className="pros-box__subtitle">
                            Програма під ваші цілі — від нуля до
                            впевненого рівня.
                        </p>
                    </div>

                    <div className="pros-box-card">
                        <svg className="pros-box__icon pros-box__icon--lessons" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <rect x="3" y="4" width="18" height="12" rx="2" />
                            <path d="M8 20h8M12 16v4" />
                        </svg>

                        <p className="pros-box__title">Індивідуальний план</p>

                        <p className="pros-box__subtitle">
                            Програма під ваші цілі — від нуля до
                            впевненого рівня.
                        </p>
                    </div>

                    <div className="pros-box-card">
                        <svg className="pros-box__icon pros-box__icon--tools" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8" />
                        </svg>

                        <p className="pros-box__title">Індивідуальний план</p>

                        <p className="pros-box__subtitle">
                            Програма під ваші цілі — від нуля до
                            впевненого рівня.
                        </p>
                    </div>

                    <div className="pros-box-card">
                        <svg className="pros-box__icon pros-box__icon--schedule" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <circle cx="12" cy="12" r="9" />
                            <path d="M12 7v5l3 2" />
                        </svg>

                        <p className="pros-box__title">Індивідуальний план</p>

                        <p className="pros-box__subtitle">
                            Програма під ваші цілі — від нуля до
                            впевненого рівня.
                        </p>
                    </div>

                    <div className="pros-box-card">
                        <svg className="pros-box__icon pros-box__icon--support" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" />
                        </svg>

                        <p className="pros-box__title">Індивідуальний план</p>

                        <p className="pros-box__subtitle">
                            Програма під ваші цілі — від нуля до
                            впевненого рівня.
                        </p>
                    </div>
                </div>

                <div className="btns-row">
                    <ButtonCTA />
                </div>
            </div>
        </section>

    )
}