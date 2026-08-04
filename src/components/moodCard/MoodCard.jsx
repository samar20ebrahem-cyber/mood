import { useState } from 'react'
import './MoodCard.css'
function MoodCard({ emoji }) {
    const [isBig, setIsBig] = useState(false)
    function handelClick() {
        setIsBig(!isBig)
    }
    return (
        <>
            <div
                onClick={handelClick}
                className={isBig ? "card active" : "card"}
            >
                {emoji}
            </div>
        </>
    )
}

export default MoodCard