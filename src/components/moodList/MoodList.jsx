import Data from "../../data/CardsData.js";
import MoodCard from '../moodCard/MoodCard.jsx'
import './MoodList.css'
function MoodList() {
    return (
        <>
            <div className="container">
                {
                    Data.map((item) =>
                    (
                        <MoodCard
                            key={item.id}
                            id={item.id}
                            emoji={item.emoji}
                        />
                    ))
                }
            </div>
        </>
    )
}

export default MoodList