import style from './ButtonContainer.module.css'


function ButtonContainer({handleOnClick}){
  
    let buttons = ["C" , "1" , "2" , "+" , "3" , "4" , "-" ,"5" , "6" , "*" , "7", "8" , "/" , "=", "9" , "0" , "."]; 
    return (
        <div id={style.buttonContainer}>
         
         {buttons.map(button => <button className={style.calculatorButton}  key={button} onClick={()=>handleOnClick(button)}>{button} </button>)}

      </div>
    )
}

export default ButtonContainer;