import { About } from "./sections/About"
import { Describe } from "./sections/Describe"
import { Pros } from "./sections/Pros"
import { Levels } from "./sections/Levels"
import { Reviews } from "./sections/Reviews"
import { Request } from "./sections/Request"

import "./Home.scss"

export function Home() {
    return (
        <div className="home-page">
            <About />
            <Describe />
            <Pros />
            <Levels />
            <Reviews />
            <Request />
        </div>
    )
}