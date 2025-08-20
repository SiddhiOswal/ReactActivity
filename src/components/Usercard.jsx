//rfce - shortcut
import tswiftImage from "../assets/tswift.png";
import "./usercard.css";
function Usercard(props) {
    return (
        <div className="div-container">
            <h1>{props.name || "Swiftie"}</h1>
            <img id="user-img"src={props.imagePath} alt="Taylor Swift"></img>
            <p>
                <h3>{props.info}</h3>
            </p>
        </div>
    );
}

export default Usercard;
