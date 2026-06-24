import { useState } from 'react'

import './App.css'

function App() {
  const [input, setinput] = useState("")

  const handleClick = (value) =>{
    setinput(input + value)
  }

  const clearinput = () => {
    setinput("")
  }

  const calculate = () => {
    try {
      setinput(eval(input).toString())
    } catch {
      setinput("Error")
    }
  }

  return (
    <div className="calculator">
      <h1>Calculator</h1>
          
        <input
            type="text"
            value={input}
            readOnly
        />
          
        <div>
          <button onClick={() => handleClick("7")}>7</button>
          <button onClick={() => handleClick("8")}>8</button>
          <button onClick={() => handleClick("9")}>9</button>
          <button className='operator' onClick={() => handleClick("/")}>/</button>
        </div>

         <div>
          <button onClick={() => handleClick("4")}>4</button>
          <button onClick={() => handleClick("5")}>5</button>
          <button onClick={() => handleClick("6")}>6</button>
          <button className='operator' onClick={() => handleClick("*")}>*</button>
        </div>

         <div>
          <button onClick={() => handleClick("1")}>1</button>
          <button onClick={() => handleClick("2")}>2</button>
          <button onClick={() => handleClick("3")}>3</button>
          <button className='operator' onClick={() => handleClick("-")}>-</button>
        </div>

         <div>
          <button onClick={() => handleClick("0")}>0</button>
          <button onClick={() => handleClick(".")}>.</button>
          <button className='equal-btn' style={{}} onClick={calculate}>=</button>
          <button className='operator' onClick={() => handleClick("+")}>+</button>
        </div>

        <div className='button-block'>
          <button className='clear-btn' onClick={clearinput}>Clear</button>
        </div>

    </div>
  )
}

      
export default App
