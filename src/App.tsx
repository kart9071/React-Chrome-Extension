import { useEffect, useState } from "react";
import "./App.css";
import FloatingButtons from "./component/FloatingButtons";

function App() {
  const [chartNumber, setChartNumber] = useState("");
  const [patientName, setPatientName] = useState("");
  const [showFloatingButtons, setShowFloatingButtons] = useState(false);

  useEffect(() => {
    const chart =
      document.querySelector("#chartNumber")?.textContent?.trim() || "";

    const patient =
      document.querySelector("#patientName")?.textContent?.trim() || "";

    setChartNumber(chart);
    setPatientName(patient);
  }, []);

  const handleStart = () => {
    console.log("Chart Number:", chartNumber);
    console.log("Patient Name:", patientName);

    setShowFloatingButtons(true);
  };

  return (
    <>
      {/* Floating Buttons */}
      {showFloatingButtons && <FloatingButtons />}

      {/* Main Panel */}
      <div
        style={{
          position: "fixed",
          top: "20px",
          right: "20px",
          zIndex: 999999,
          background: "white",
          border: "1px solid #ccc",
          borderRadius: "10px",
          padding: "16px",
          width: "300px",
          boxShadow: "0 2px 10px rgba(0,0,0,0.2)"
        }}
      >
        <h3>AADI 3.0</h3>

        <input
          type="text"
          placeholder="Chart Number"
          value={chartNumber}
          onChange={(e) => setChartNumber(e.target.value)}
          style={{
            width: "100%",
            padding: "8px",
            marginBottom: "10px"
          }}
        />

        <input
          type="text"
          placeholder="Patient Name"
          value={patientName}
          onChange={(e) => setPatientName(e.target.value)}
          style={{
            width: "100%",
            padding: "8px",
            marginBottom: "10px"
          }}
        />

        <button
          onClick={handleStart}
          style={{
            width: "100%",
            padding: "10px",
            cursor: "pointer"
          }}
        >
          Start
        </button>
      </div>
    </>
  );
}

export default App;