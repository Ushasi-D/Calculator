import { useState } from 'react'
import './App.css'
import { useEffect } from 'react';
import TemperatureConverter from './TemperatureConverter';


function App() {

  const [mode,setMode]=useState('standard');
  const [showMenu, setShowMenu] = useState(false);
  const [input,setInput]=useState('');
  const [result,setResult]=useState('');
  const[history,setHistory]=useState([]);

  useEffect(()=>{
    const handleKeyDown=(e)=>{
      if (mode !== 'standard') return;
      const key=e.key;
      if((/\d/).test(key)||['+','-','*','/','.','(',')','%'].includes(key)){
        setInput(prev=>prev+key);
      }else if (key==='Enter'){
        handleCalculate();
      }else if(key==='Backspace'){
        handleDelete();
      }
    };
    window.addEventListener('keydown',handleKeyDown);
    return () => window.removeEventListener('keydown',handleKeyDown);
  },[input,mode]);

  const handleClick=(value)=>{
    setInput(input+value);
  };
  const handleDelete=()=>{
    setInput(input.slice(0,-1));
  };
  const handleClear=()=>{
    setInput('');
    setResult('');
  };
  const handleCalculate = async () =>{
    if(!input)
      return;
    try{
      const response = await fetch('http://localhost:5000/calculate',{
        method: 'POST',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify({expression:input})
      });
      const data = await response.json();
      setResult(data.result);
      setHistory(prev=>[...prev,`${input}=${data.result}`]);
      setInput('');
    }catch(error){
      setResult('Error');
    }
  };

  const StandardCalculator = () => (
    <div className="calculator">
      <h2>Standard Calculator</h2>
      <input type="text" value={input} readOnly/>
      <div className="result">Result: {result}</div>
      <div className='buttons'>
        {['%','√','(',')','1','2','3','+','4','5','6','-','7','8','9','*','0','.','/'].map((btn)=>(
          <button key={btn} onClick={()=>handleClick(btn)}>{btn}</button>
        ))}
        <button onClick={handleCalculate} disabled={!input}>=</button>
        <button onClick={handleDelete}>x</button>
        <button className='clear' onClick={handleClear} >AC</button>
      </div>
      <h3>History</h3>
      <ul>
        {history.map((entry, idx) => (
          <li key={idx}>{entry}</li>
        ))}
      </ul>
    </div>
  );

  return (
    <>
      <div className="app-container">
      {/* Hamburger Menu */}
      <div className="menu">
        <div className="hamburger" onClick={() => setShowMenu(!showMenu)}>
           🔞
        </div>
        {showMenu && (
          <div className="menu-options">
            <button onClick={() => setMode('standard')}>Standard</button>
            <button onClick={() => setMode('temperature')}>Temperature</button>
            <button onClick={() => setMode('programmer')}>Programmer</button>
            <button onClick={() => setMode('scientific')}>Scientific</button>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="content">
        {mode === 'standard' && <StandardCalculator />}
        {mode === 'temperature' && <TemperatureConverter />}
        {mode === 'programmer' && <h2>Programmer Calculator (Coming Soon)</h2>}
        {mode === 'scientific' && <h2>Scientific Calculator (Coming Soon)</h2>}
      </div>
    </div>
    </>
  );
}

export default App
