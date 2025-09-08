
import ChatWindow from "./components/ChatWindow";
import "./App.css";

import weatherImage from "./assets/weatherImage.png";

function App() {
  return (
    <div className="app">
      <div className="cls-heading">
        <img
          src={weatherImage}
          alt="weather"
          className="weather-logo-img"
        />
        <h1>Know The Weather...</h1>
      </div>
      <ChatWindow />
    </div>
  );
}

export default App;
