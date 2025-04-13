import { useState } from 'react';
import Auth from "./Authorization/Auth";
import "./App.css"

function App() {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div>
      <Auth isLogin={isLogin} setIsLogin={setIsLogin} />
    </div>
  );
}

export default App
