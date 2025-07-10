import React from 'react';
import './App.css';
import LoginPage from './Component/LoginPage/LoginPage';
import HomePage from './Component/HomePage/Home';

function App() {
  const user = JSON.parse(localStorage.getItem("users"));

  return (
    <div className="App">
      {user ? <HomePage /> : <LoginPage />}
    </div>
  );
}

export default App;
