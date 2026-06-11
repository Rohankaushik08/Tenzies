import "./comp.css"
export default function Die(props){
    return (
        <button id="box" style={props.isHeld ? {backgroundColor:'#59E391'}:null} onClick={()=>props.hold(props.id)}
            aria-label={`Dice value is ${props.numb},${props.isHeld?"Held":"Not Held"}`}
            aria-pressed={props.isHeld}
            tabIndex={0}
        >
            <h4>{props.numb}</h4>
        </button>
    )
}