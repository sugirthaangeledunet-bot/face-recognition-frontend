import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import HomePage from './components/HomePage';
import EmployeeCheckInPage from './components/EmployeeCheckInPage';
import EmployeeRegistrationPage from './components/EmployeeRegistrationPage';
import FaceRecognitionPage from './components/FaceRecognitionPage';
import VerificationScreen from './components/VerificationScreen';
import CheckInConfirmationScreen from './components/CheckInConfirmationScreen';
import BookSpacePage from './components/BookSpacePage';
import { EmployeeProvider } from './context/EmployeeContext';

function App() {
  return (
    <EmployeeProvider>
      <Router>
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/employee-checkin" element={<EmployeeCheckInPage />} />
              <Route path="/employee-registration" element={<EmployeeRegistrationPage />} />
              <Route path="/face-recognition" element={<FaceRecognitionPage />} />
              <Route path="/verification" element={<VerificationScreen />} />
              <Route path="/checkin-confirmation" element={<CheckInConfirmationScreen />} />
              <Route path="/book-space" element={<BookSpacePage />} />
            </Routes>
          </AnimatePresence>
        </div>
      </Router>
    </EmployeeProvider>
  );
}

export default App;