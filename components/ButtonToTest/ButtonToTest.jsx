'use client'

import './ButtonToTest.scss'

export function ButtonToTest({ text = "Пройти тест на рівень" }) {

    const handleClick = () => {
        window.alert("Hello")
    }

    return (
        <button className="ButtonToTest" onClick={handleClick}>
            {text}
        </button>
    )
}
