import { useEffect, useState } from "react";
import GaugeComponent from "react-gauge-component";
import "./App.css";

function App() {
  const [speed, setSpeed] = useState(0);
  const [time, setTime] = useState("");

  useEffect(() => {
    const socket = new WebSocket("ws://127.0.0.1:8000/ws");

    socket.onmessage = (event) => {
      const data = JSON.parse(event.data);
      setSpeed(data.speed);
      setTime(data.timestamp);
    };

    socket.onerror = (err) => console.log(err);

    return () => socket.close();
  }, []);

  const getStatus = () => {
    if (speed < 40)
      return {
        text: "🟢 Normal",
        color: "#22c55e",
      };

    if (speed < 80)
      return {
        text: "🟡 Moderate",
        color: "#facc15",
      };

    return {
      text: "🔴 High",
      color: "#ef4444",
    };
  };

  const status = getStatus();

  return (
    <div className="page">

      <div className="dashboard">

        <h1 className="title">
          🚗 Real-Time Speedometer Dashboard
        </h1>

        <p className="subtitle">
          Vehicle Speed Monitoring System
        </p>

        <div className="gauge-box">

          <GaugeComponent
            value={speed}
            type="radial"

            arc={{
              colorArray: [
                "#22c55e",
                "#facc15",
                "#ef4444",
              ],
              subArcs: [
                { limit: 40 },
                { limit: 80 },
                {},
              ],
              padding: 0.02,
              width: 0.30,
            }}

            pointer={{
              elastic: true,
              animationDelay: 0,
            }}

            labels={{
              valueLabel: {
                style: {
                  fontSize: "38px",
                  fill: "#ffffff",
                  fontWeight: "bold",
                },
                formatTextValue: () =>
                  `${speed.toFixed(2)} km/h`,
              },
            }}
          />

        </div>

        <div className="live">
          🟢 LIVE
        </div>

        <div className="cards">

          <div className="card">

            <h3>Current Speed</h3>

            <h2>
              {speed.toFixed(2)} km/h
            </h2>

          </div>

          <div className="card">

            <h3>Maximum Speed</h3>

            <h2>120 km/h</h2>

          </div>

          <div className="card">

            <h3>Status</h3>

            <h2 style={{ color: status.color }}>
              {status.text}
            </h2>

          </div>

        </div>

        <div className="time-card">

          <h3>Last Updated</h3>

          <p>
            {time
              ? new Date(time).toLocaleString()
              : "--"}
          </p>

        </div>

      </div>

    </div>
  );
}

export default App;