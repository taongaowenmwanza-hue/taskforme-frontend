import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { useAuth } from './contexts/AuthContext';
import Login from './components/Login';
import Register from './components/Register';
import Dashboard from './components/Dashboard';
import Marketplace from './components/Marketplace';
import PostTask from './components/PostTask';
import TaskerProfile from './components/TaskerProfile';
import TrustSystem from './components/TrustSystem';
import TaskDetail from './components/TaskDetail';
import VerifyOTP from './components/VerifyOTP';
import './App.css';

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#00ff88',
      light: '#66ffaa',
      dark: '#00cc66',
    },
    secondary: {
      main: '#8a2be2',
      light: '#9d4fe3',
      dark: '#6a1cb0',
    },
    background: {
      default: '#0a0a0a',
      paper: '#1a1a1a',
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
  },
});

function App() {
  const { user } = useAuth();

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <div className="App">
          <Routes>
            <Route path="/login" element={!user ? <Login /> : <Navigate to="/dashboard" />} />
            <Route path="/register" element={!user ? <Register /> : <Navigate to="/dashboard" />} />
            <Route path="/dashboard" element={user ? <Dashboard /> : <Navigate to="/login" />} />
            <Route path="/marketplace" element={user ? <Marketplace /> : <Navigate to="/login" />} />
            <Route path="/post-task" element={user ? <PostTask /> : <Navigate to="/login" />} />
            <Route path="/tasker/:taskerId" element={user ? <TaskerProfile /> : <Navigate to="/login" />} />
            <Route path="/trust-system" element={user ? <TrustSystem /> : <Navigate to="/login" />} />
            <Route path="/task/:id" element={user ? <TaskDetail /> : <Navigate to="/login" />} />
            <Route path="/verify-otp" element={<VerifyOTP />} />
            <Route path="/" element={<Navigate to={user ? "/dashboard" : "/login"} />} />
          </Routes>
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;