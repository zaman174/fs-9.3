import React, { useEffect, useState } from "react";

function App() {
  const [message, setMessage] = useState("Loading...");

  useEffect(() => {
    fetch("http://<YOUR-BACKEND-ALB-DNS-NAME>/")
      .then((res) => res.text())
      .then((data) => setMessage(data))
      .catch((err) => setMessage("Error connecting to backend."));
  }, []);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Full Stack App on AWS with Load Balancer 🌐</h1>
      <p>{message}</p>
    </div>
  );
}

export default App;
