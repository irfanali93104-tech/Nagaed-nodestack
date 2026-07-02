import { useMemo, useState } from "react"
import './App.css';

function App() {
  const [height, setheight] = useState(180);
  const [weight, setweight] = useState(70);

  function onWeightChange(event) {
    setweight(event.target.value)
  }

  function onHeightChange(event) {
    setheight(event.target.value)
  }

  const output = useMemo(() => {
    const calculateHeight = height / 100;
    return (weight /
      (calculateHeight * calculateHeight)).toFixed(1)
  }, [weight, height]);


  return (

    <main>
      <h1>BMI CALCULATOR</h1>
      <div className="input-section">
        <p className="slider-output">Weight:{weight}</p>
        <input className="input-slider"
          type="range"
          step="1"
          min="40"
          max="200"
          onChange={onWeightChange}
        />
        <p className="slider-output">Height:{height}cm</p>
        <input className="input-slider"
          type="range"
          onChange={onHeightChange}
        />
        <div className="output-section">
          <p>Your BMI is</p>
          <p className="output">{output}</p>
        </div>

      </div>
    </main>

  )
}

export default App
