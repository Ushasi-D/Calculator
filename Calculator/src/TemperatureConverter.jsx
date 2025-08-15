import React, { useState } from "react";
import "./TemperatureConverter.css";

const TemperatureConverter = () => {
  const [value, setValue] = useState("");
  const [fromUnit, setFromUnit] = useState("Celsius");
  const [toUnit, setToUnit] = useState("Fahrenheit");
  const [result, setResult] = useState("");
  const [history, setHistory] = useState([]);

  const handleClick = (num) => {
    setValue((prev) => prev + num);
  };

  const convertTemperature = () => {
    if (value === "" || isNaN(value)) {
      setResult("Invalid input");
      return;
    }

    let temp = parseFloat(value);
    let converted;

    // Convert to Celsius first
    if (fromUnit === "Celsius") converted = temp;
    if (fromUnit === "Fahrenheit") converted = (temp - 32) * (5 / 9);
    if (fromUnit === "Kelvin") converted = temp - 273.15;

    // Convert from Celsius to target unit
    if (toUnit === "Celsius") converted = converted;
    if (toUnit === "Fahrenheit") converted = converted * (9 / 5) + 32;
    if (toUnit === "Kelvin") converted = converted + 273.15;

    const finalResult = `${converted.toFixed(2)} °${toUnit[0]}`;
    setResult(finalResult);

    // Add to history
    setHistory((prev) => [...prev, `${value} ${fromUnit} = ${finalResult} ${toUnit}`]);
  };

  const handleDelete = () => {
    setValue(value.slice(0, -1));
  };

  const handleClear = () => {
    setValue("");
    setResult("");
  };

  return (
    <div className="temp-calculator">
      <h2 style={{ color: "white" }}>Temperature Converter</h2>

      <input
        type="number"
        value={value}
        placeholder="Enter temperature"
        onChange={(e) => setValue(e.target.value)}
      />
     {result && <div className="temp-result">Result: {result}</div>}<br/>

      {/* From & To in same row */}
        <div className="dropdown-row">
        <label>From:</label>
        <select
            value={fromUnit}
            onChange={(e) => setFromUnit(e.target.value)}
            className="dropdown"
        >
            <option value="Celsius">Celsius (°C)</option>
            <option value="Fahrenheit">Fahrenheit (°F)</option>
            <option value="Kelvin">Kelvin (K)</option>
        </select>

        <label>To:</label>
        <select
            value={toUnit}
            onChange={(e) => setToUnit(e.target.value)}
            className="dropdown"
        >
            <option value="Celsius">Celsius (°C)</option>
            <option value="Fahrenheit">Fahrenheit (°F)</option>
            <option value="Kelvin">Kelvin (K)</option>
        </select>
        </div>


      {/* Number Pad */}
      <div className="temp-buttons">
        {[1, 2, 3].map((n) => (
          <button key={n} onClick={() => handleClick(n)}>{n}</button>
        ))}
      </div>
      <div className="temp-buttons">
        {[4, 5, 6].map((n) => (
          <button key={n} onClick={() => handleClick(n)}>{n}</button>
        ))}
      </div>
      <div className="temp-buttons">
        {[7, 8, 9].map((n) => (
          <button key={n} onClick={() => handleClick(n)}>{n}</button>
        ))}
      </div>
      <div className="temp-buttons">
        <button onClick={() => handleClick(0)}>0</button>
        <button onClick={() => handleClick(".")}>.</button>
      </div>

      {/* Action Buttons */}
      <div className="temp-buttons">
        <button onClick={convertTemperature}>=</button>
        <button onClick={handleDelete}>x</button>
        <button className="clear" onClick={handleClear}>AC</button>
      </div>

      

      {/* History */}
      <div className="history">
        <h3>History</h3>
        <ul>
          {history.map((entry, idx) => (
            <li key={idx}>{entry}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default TemperatureConverter;
