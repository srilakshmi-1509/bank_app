import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter as Router, Routes, Route , Link} from 'react-router-dom';
import Home from './Components/Home';
import Register from './Components/Register';
import Login from './Components/Login';
import CreateAccount from './Components/CreateAccount';
import ViewAccount from './Components/ViewAccount';
import Deposit from './Components/Deposit';
import Withdraw from './Components/Withdraw';
import Balance from './Components/Balance';
import History from './Components/History';
import './App.css';

function App() {
  return (
    <Router>
      <div>
        
        <h1 className="app-title">🏦 Bank Application</h1>
        
       <nav className="navbar">
        <Link to="/">Home</Link>
        <Link to="/Register">Register</Link> 
        <Link to="/login">Login</Link> 
        <Link to="/createAccount">Create Account</Link> 
        <Link to="/viewAccount">View Account</Link> 
        <Link to="/deposit">Deposit</Link> 
        <Link to="/withdraw">Withdraw</Link> 
        <Link to="/balance">Balance</Link>  
        <Link to="/history">History</Link>
      </nav>
     
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/Register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/createAccount" element={<CreateAccount />} />
          <Route path="/viewAccount" element={<ViewAccount />} />
          <Route path="/deposit" element={<Deposit />} />
          <Route path="/withdraw" element={<Withdraw />} />
          <Route path="/balance" element={<Balance />} />
          <Route path="/history" element={<History />} />
        </Routes>
      </div>
    </Router>
   
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);

