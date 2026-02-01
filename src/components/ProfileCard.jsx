export const ProfileCard = (props) => {
    const { currEle } = props;
    const btn_style = {
        padding: "1.2rem 2.4rem",
        border: "none",
        fontSize: "1.6rem",
        background: "var(--btn-hover-bg-color)",
        color: "var(--par-color)"
    }
    return (
        <div className="card">
            <div>
                <img src={currEle.img_url}
                    alt={currEle.name}
                    width="50%"
                    height="40%" />
            </div>
            <div className="card-content">
                <h2>Name: {currEle.name}</h2>
                <h3>Rating: <span className="super_hit">{currEle.rating}</span></h3>
                <p>Summary: {currEle.description}</p>
                <p>Genre: {currEle.genre}</p>
                <p>Cast: {currEle.cast}</p>
                <a href={currEle.watch_url} target="_blank">
                    <button style={btn_style}>Watch now</button>
                </a>
            </div>
        </div>
    )
}