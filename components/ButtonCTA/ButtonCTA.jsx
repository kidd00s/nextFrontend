'use client'

import './ButtonCTA.scss'

export function ButtonCTA({ text = "Записатися на урок" }) {

    const handleClick = () => {
        window.alert("Hello")
    }

    return (
        <button className="ButtonCTA" onClick={handleClick}>
            {text}
        </button>
    )
}
