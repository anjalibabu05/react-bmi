import { useState } from "react";
import "./App.css";

function App() {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [bmi, setBmi] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const validateInput = (value) => {
    // Allow only positive decimal numbers
    return /^[0-9]*\.?[0-9]+$/.test(value);
  };

  const calculateBMI = () => {
    if (!validateInput(weight) || !validateInput(height)) {
      setError("⚠️ Enter valid numeric values for weight and height.");
      setBmi(null);
      setMessage("");
      return;
    }

    const weightNum = parseFloat(weight);
    const heightNum = parseFloat(height);

    if (heightNum <= 0) {
      setError("⚠️ Height must be greater than 0.");
      return;
    }

    const heightInMeters = heightNum / 100;
    const calculatedBMI = (weightNum / (heightInMeters * heightInMeters)).toFixed(2);

    setBmi(calculatedBMI);
    setError("");

    let classification = "";
    let advice = "";

    if (calculatedBMI < 18.5) {
      classification = "Underweight";
      const targetWeight = 18.5 * heightInMeters * heightInMeters;
      const gain = (targetWeight - weightNum).toFixed(1);
      advice = `👉 Gain at least ${gain} kg to reach a healthy BMI.`;
    } else if (calculatedBMI < 24.9) {
      classification = "Normal weight";
    } else if (calculatedBMI < 29.9) {
      classification = "Overweight";
    } else {
      classification = "Obese";
    }

    setMessage(`${classification}${advice ? " – " + advice : ""}`);
  };

  return (
    <div className="container">
      <h1>BMI Calculator</h1>

      <div className="input-group">
        <label>Weight (kg):</label>
        <input
          type="text"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
          placeholder="Enter weight in kg"
        />
      </div>

      <div className="input-group">
        <label>Height (cm):</label>
        <input
          type="text"
          value={height}
          onChange={(e) => setHeight(e.target.value)}
          placeholder="Enter height in cm"
        />
      </div>

      <button onClick={calculateBMI}>Calculate</button>

      {error && <div className="error">{error}</div>}
      {bmi && (
        <div className="result">
          <p>Your BMI is <strong>{bmi}</strong></p>
          <p className="message">{message}</p>
        </div>
      )}
    </div>
  );
}

export default App;
