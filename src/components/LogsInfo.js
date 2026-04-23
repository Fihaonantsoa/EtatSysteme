import { useEffect, useState, useRef } from "react";

export default function LogsInfo() {
  const [logs, setLogs] = useState([]);
  const logsEndRef = useRef(null);

  useEffect(() => {
    const ws = new WebSocket("ws://localhost:5000");

    ws.onmessage = (event) => {
      setLogs((prev) => [...prev, event.data]);
    };

    ws.onopen = () => console.log("Connected to WebSocket");
    ws.onclose = () => console.log("Disconnected");

    return () => ws.close();
  }, []);

  useEffect(() => {
    logsEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [logs]);

  return (
    <div style={{ padding: 20, height: "90vh", overflowY: "auto", backgroundColor: "#111", color: "#0f0", fontFamily: "monospace" }}>
      {logs.map((line, i) => (
        <div key={i}>{line}</div>
      ))}
      <div ref={logsEndRef} />
    </div>
  );
}


// import { useEffect, useState, useRef } from "react";

// export default function LogsInfo() {
//   const [logs, setLogs] = useState([]);
//   const logsEndRef = useRef(null);

//   useEffect(() => {
//     const ws = new WebSocket("ws://localhost:5000");

//     ws.onmessage = (event) => {
//       setLogs((prev) => [...prev, event.data]);
//     };

//     ws.onopen = () => console.log("Connected to WebSocket");
//     ws.onclose = () => console.log("Disconnected");

//     return () => ws.close();
//   }, []);

//   // Auto-scroll to bottom
//   useEffect(() => {
//     logsEndRef.current?.scrollIntoView({ behavior: "smooth" });
//   }, [logs]);

//   return (
//     <div style={{ padding: 20, height: "90vh", overflowY: "auto", backgroundColor: "#111", color: "#0f0", fontFamily: "monospace" }}>
//       {logs.map((line, i) => (
//         <div key={i}>{line}</div>
//       ))}
//       <div ref={logsEndRef} />
//     </div>
//   );
// }
