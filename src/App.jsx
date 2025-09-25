import Display  from './components/Display';
import ButtonContainer from './components/ButtonContainer';
import style from './App.module.css'
import "bootstrap/dist/css/bootstrap.min.css";
import { useState } from 'react';

function App() {

  let [calVal , setCalVal] = useState("");

  let handleOnClick = (buttonName)=>{
    
    if(buttonName==="C"){
      setCalVal("");

    }
    
    else if(buttonName==="="){
        
      let result;

      try{
        result = eval(calVal)
        setCalVal(result);
      }catch(error){
        setCalVal("Invalid Expression !! Click C to continue")
      }
    
    }
    
    else {

    let newVal = calVal + buttonName;
    setCalVal(newVal)
    }
    console.log(`${buttonName} button is clicked`)
  }
  
  return (
  <>
    <h1 className={style.header} >Simple Calculator</h1>
    <div className={style.calculator}>
      <Display displayVal = {calVal}/>
      <ButtonContainer handleOnClick={handleOnClick}/>
    </div>

  </>
  )
}

export default App
