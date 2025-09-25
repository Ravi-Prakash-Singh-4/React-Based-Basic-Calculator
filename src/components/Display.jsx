import style from "./Display.module.css"

function Display({displayVal}){

    return (
       <input type="text"  id= {style.display}  readOnly value={displayVal}></input>
    )
}

export default Display;