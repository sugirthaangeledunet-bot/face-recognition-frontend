import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Camera, Mail, ArrowLeft, Loader } from 'lucide-react';
import { useEmployee } from '../context/EmployeeContext';

// Mock employee data
const mockEmployees = [
  {
    id: '1',
    name: 'John Smith',
    company: 'Tech Corp',
    email: 'john.smith@techcorp.com',
    phone: '+1 (555) 123-4567',
  },
  {
    id: '2',
    name: 'Sarah Johnson',
    company: 'Innovation Labs',
    email: 'sarah.johnson@innovlabs.com',
    phone: '+1 (555) 987-6543',
  },
];

const FaceRecognitionPage: React.FC = () => {
  const navigate = useNavigate();
  const { setEmployee } = useEmployee();
  const [isRecognizing, setIsRecognizing] = useState(false);
  const [showEmailLookup, setShowEmailLookup] = useState(false);
  const [email, setEmail] = useState('');
  const [isCameraActive, setIsCameraActive] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (isCameraActive) {
      startCamera();
    }
    return () => {
      stopCamera();
    };
  }, [isCameraActive]);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (error) {
      console.error('Error accessing camera:', error);
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const tracks = (videoRef.current.srcObject as MediaStream).getTracks();
      tracks.forEach(track => track.stop());
    }
  };

  const handleFaceRecognition = () => {
    setIsRecognizing(true);
    // Simulate face recognition process
    setTimeout(() => {
      const employee = mockEmployees[0];
      const now = new Date();
      setEmployee({
        ...employee,
        checkInTime: now.toLocaleTimeString(),
        purpose: 'Daily Work',
        location: 'Main Office - Floor 2'
      });
      setIsRecognizing(false);
      navigate('/verification');
    }, 3000);
  };

  const handleEmailLookup = () => {
    const employee = mockEmployees.find(emp => emp.email.toLowerCase() === email.toLowerCase());
    if (employee) {
      const now = new Date();
      setEmployee({
        ...employee,
        checkInTime: now.toLocaleTimeString(),
        purpose: 'Daily Work',
        location: 'Main Office - Floor 2'
      });
      navigate('/verification');
    } else {
      alert('Employee not found. Please check your email address.');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen flex items-center justify-center p-4"
    >
      <div className="w-full max-w-md">
        <motion.button
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          onClick={() => navigate('/employee-checkin')}
          className="mb-8 flex items-center text-gray-600 hover:text-gray-800 transition-colors"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back
        </motion.button>

        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100"
        >
          <div className="text-center mb-6">
            <h1 className="text-2xl font-bold text-gray-800 mb-2">Face Recognition</h1>
            <p className="text-gray-600">Position yourself in front of the camera</p>
          </div>

          {!showEmailLookup ? (
            <div className="space-y-6">
              <div className="relative bg-gray-100 rounded-xl overflow-hidden">
                {isCameraActive ? (
                  <video
                    ref={videoRef}
                    autoPlay
                    playsInline
                    muted
                    className="w-full h-64 object-cover"
                  />
                ) : (
                  <div className="h-64 flex items-center justify-center">
                    <button
                      onClick={() => setIsCameraActive(true)}
                      className="flex flex-col items-center text-gray-600 hover:text-gray-800 transition-colors"
                    >
                      <Camera className="w-12 h-12 mb-2" />
                      <span>Activate Camera</span>
                    </button>
                  </div>
                )}
                
                {isRecognizing && (
                  <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                    <div className="text-white text-center">
                      <Loader className="w-8 h-8 animate-spin mx-auto mb-2" />
                      <p>Recognizing face...</p>
                    </div>
                  </div>
                )}
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleFaceRecognition}
                disabled={!isCameraActive || isRecognizing}
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-6 rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isRecognizing ? 'Recognizing...' : 'Start Face Recognition'}
              </motion.button>

              <div className="text-center">
                <p className="text-gray-500 mb-2">or</p>
                <button
                  onClick={() => setShowEmailLookup(true)}
                  className="flex items-center justify-center text-blue-600 hover:text-blue-700 transition-colors mx-auto"
                >
                  <Mail className="w-4 h-4 mr-2" />
                  Use email lookup instead
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Mail className="w-8 h-8 text-blue-600" />
                </div>
                <h2 className="text-xl font-semibold text-gray-800 mb-2">Email Lookup</h2>
                <p className="text-gray-600">Enter your registered email address</p>
              </div>

              <div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                />
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleEmailLookup}
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-6 rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                Look Up Employee
              </motion.button>

              <div className="text-center">
                <button
                  onClick={() => setShowEmailLookup(false)}
                  className="text-blue-600 hover:text-blue-700 transition-colors"
                >
                  Back to face recognition
                </button>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </motion.div>
  );
};

export default FaceRecognitionPage;