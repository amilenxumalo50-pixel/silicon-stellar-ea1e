import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from '@pages/Home';
import Login from '@pages/Login';
import Register from '@pages/Register';
import SafetyAlerts from '@pages/SafetyAlerts';
import SkillsMarketplace from '@pages/SkillsMarketplace';
import USSDAccess from '@pages/USSDAccess';
import WorkerProfile from '@pages/WorkerProfile';
import Dashboard from '@pages/Dashboard';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/alerts" element={<SafetyAlerts />} />
      <Route path="/skills" element={<SkillsMarketplace />} />
      <Route path="/ussd" element={<USSDAccess />} />
      <Route path="/profile/:id" element={<WorkerProfile />} />
      <Route path="/dashboard" element={<Dashboard />} />
    </Routes>
  );
}