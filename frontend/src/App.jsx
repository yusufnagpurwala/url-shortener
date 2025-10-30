import React from 'react';
import { Button, Container, Typography, Box } from '@mui/material';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import SignUp from './pages/SignUp';
import Login from './pages/Login';
import CreateUrlPage from './pages/CreateUrlPage';
import Navbar from './components/Navbar';
import { isAuthenticated } from './utils/auth';

export default function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path='/' element={<HomePage />} />
        <Route path='/dashboard' element={ isAuthenticated() ? <HomePage /> : ''} />
        <Route path='/create-url' element={ isAuthenticated() ? <CreateUrlPage /> : ''} />
        <Route path='/signup' element={<SignUp />} />
        <Route path='/login' element={<Login />} />
      </Routes>
    </Router>
  );
}