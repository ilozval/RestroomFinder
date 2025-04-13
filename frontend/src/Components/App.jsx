import { Routes, Route, Navigate } from 'react-router-dom';
import { useState } from 'react';
import Auth from "./Authorization/Auth";
import Home from './Home';
import "./App.css";

const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem("token");
  return token ? children : <Navigate to="/auth" />;
};

function App() {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <Routes>
      <Route path="/auth" element={<Auth isLogin={isLogin} setIsLogin={setIsLogin} />} />
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <Home />
          </ProtectedRoute>
        }
      />
      <Route
        path="*"
        element={
          localStorage.getItem("token") ? <Navigate to="/" /> : <Navigate to="/auth" />
        }
      />
    </Routes>
  );
}

export default App;
