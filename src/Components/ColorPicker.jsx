import { useState, useEffect } from "react";

function ColorPicker() {
    const [color, setColor] = useState('white')
    useEffect(()=>{
      document.title=`Color: ${color}`
    },[color])

    return (
      <div className="App" style={{
        background:color,
        width: 195,
        height:200,
        border:10
      }}>
        <h2>COLOR PICKER</h2>
        <button onClick={()=>setColor('red')}>Red</button>
        <button onClick={()=>setColor('green')}>Green</button>
        <button onClick={()=>setColor('blue')}>Blue</button>
      </div>
    );
  }

  export default ColorPicker;