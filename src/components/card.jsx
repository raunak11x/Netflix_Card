import { ProfileCard } from "./ProfileCard.jsx";
import Raunak from "../api/netflix.json"

 const Card = () => {
    return (
        <ul className="grid grid-three-cols">
            {
                Raunak.map((currEle) => {
                    return <ProfileCard key={currEle} currEle={currEle} />
                })}
        </ul>
    )
}

export default Card;