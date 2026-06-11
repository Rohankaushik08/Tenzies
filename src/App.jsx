import './App.css'
import Die from '../Components/die'
import React from 'react';
import { nanoid } from "nanoid"
import { renderToPipeableStream } from 'react-dom/server';
import Confetti from 'react-confetti'
function App() {
  function generateAllNewDice() {
    const newNumbs = [];
    for (let i = 0; i < 10; i++) {
      let newNumb = Math.floor(Math.random() * (6) + 1);
      newNumbs.push({
        value: newNumb,
        isHeld: false,
        id: nanoid()
      });
    }
    return newNumbs;
  }
  const [numbOnDies, setNumbOnDies] = React.useState(()=>generateAllNewDice());
  const [ct,setct]=React.useState(0);
  function hold(id) {
    setNumbOnDies(() => {
      return (
        numbOnDies.map((curr) => {
          if (curr.id === id) {
            curr = {
              ...curr,
              isHeld: !curr.isHeld
            }
          }
          return curr;
        })
      )
    })

  }
  const dieComponent = numbOnDies.map((curr) => {
    return <Die key={curr.id} id={curr.id} numb={curr.value} isHeld={curr.isHeld} hold={hold} />;
  })
  function rollDice() {
    if(gameWon){
      setNumbOnDies(()=>generateAllNewDice())
      setct(0);
    }else{
      setNumbOnDies((prev) => {
        return (
          prev.map((curr) => {
            if (curr.isHeld === false) {
              curr.value = Math.floor(Math.random() * (6) + 1);
            }
            return curr;
          })
        )
      })
      setct(ct+1);
    }
  }
  function allDieHeld() {
    let awsm = true;
    numbOnDies.map((curr) => {
      if (curr.isHeld === false) awsm = false;
    })
    return awsm;
  }
  function allDieSame() {
    let awsm = true;
    let val = numbOnDies[0].value;
    numbOnDies.map((curr) => {
      if (curr.value != val) awsm = false;
    })
    return awsm;
  }
  const gameWon = allDieHeld() && allDieSame();
  const btnref = React.useRef(null);
  React.useEffect(()=>{
    if(gameWon){
      btnref.current.focus();
    }
  },[gameWon])
  return (
    <div id="bg">
      {gameWon && <Confetti />}
      <div className="sr-only">
          {gameWon && <p>Congratulation You Won the Game Press New Game to Restart</p>}
      </div>
      <main>
        <h1 className="title">Tenzies</h1>
        {!gameWon ? <p className="instructions">Roll until all dice are the same. Click each die to freeze it at its current value between rolls.</p>:<p className="instructions" style={{margin:"10px"}}>Congratulations You Won The Game</p>}
        <div id="ctnr">
          {dieComponent}
        </div>
        <button onClick={rollDice} id="rollbtn" ref={btnref}>{gameWon ? "New Game" : "Roll"}</button>
        <div id="ct">Roll Count {ct}</div>
      </main>
    </div>
  )
}

export default App
