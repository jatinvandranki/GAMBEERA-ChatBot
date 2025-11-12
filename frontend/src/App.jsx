import React from "react";
import Bot from "./component/Bot";
import "./App.css"; // keep this import

function App() {
  return (
    <div className="bg-darkBg min-h-screen flex items-center justify-center text-textLight">
      <div className="bg-darkCard p-8 rounded-2xl shadow-lg w-full max-w-2xl">
        <h1 className="text-3xl font-semibold mb-6 text-center">
          Chat Assistant
        </h1>
        <Bot />
      </div>
    </div>
  );
}

export default App;
