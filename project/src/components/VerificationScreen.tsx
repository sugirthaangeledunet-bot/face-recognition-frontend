import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, User, Building, Mail, Phone, Clock, MapPin, Target } from 'lucide-react';
import { useEmployee } from '../context/EmployeeContext';

const VerificationScreen: React.FC = () => {
  const navigate = useNavigate();
  const { employee } = useEmployee();

  if (!employee) {
    navigate('/face-recognition');
    return null;
  }

  const handleConfirmIdentity = () => {
    navigate('/checkin-confirmation');
  };

  const handleNotMe = () => {
    navigate('/face-recognition');
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen flex items-center justify-center p-4"
    >
      <div className="w-full max-w-lg">
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100"
        >
          <div className="text-center mb-6">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
              className="flex justify-center mb-4"
            >
              <div className="p-3 bg-green-100 rounded-full">
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
            </motion.div>
            <h1 className="text-2xl font-bold text-gray-800 mb-2">Face recognition successful ✅</h1>
            <p className="text-gray-600">Please verify your identity below</p>
          </div>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="space-y-4 mb-8"
          >
            <div className="flex items-center p-3 bg-gray-50 rounded-lg">
              <User className="w-5 h-5 text-gray-600 mr-3" />
              <div>
                <p className="text-sm text-gray-500">Employee Name</p>
                <p className="font-semibold text-gray-800">{employee.name}</p>
              </div>
            </div>

            <div className="flex items-center p-3 bg-gray-50 rounded-lg">
              <Building className="w-5 h-5 text-gray-600 mr-3" />
              <div>
                <p className="text-sm text-gray-500">Company</p>
                <p className="font-semibold text-gray-800">{employee.company}</p>
              </div>
            </div>

            <div className="flex items-center p-3 bg-gray-50 rounded-lg">
              <Mail className="w-5 h-5 text-gray-600 mr-3" />
              <div>
                <p className="text-sm text-gray-500">Email ID</p>
                <p className="font-semibold text-gray-800">{employee.email}</p>
              </div>
            </div>

            <div className="flex items-center p-3 bg-gray-50 rounded-lg">
              <Phone className="w-5 h-5 text-gray-600 mr-3" />
              <div>
                <p className="text-sm text-gray-500">Phone Number</p>
                <p className="font-semibold text-gray-800">{employee.phone}</p>
              </div>
            </div>

            <div className="flex items-center p-3 bg-gray-50 rounded-lg">
              <Clock className="w-5 h-5 text-gray-600 mr-3" />
              <div>
                <p className="text-sm text-gray-500">Check-in Time</p>
                <p className="font-semibold text-gray-800">{employee.checkInTime}</p>
              </div>
            </div>

            <div className="flex items-center p-3 bg-gray-50 rounded-lg">
              <Target className="w-5 h-5 text-gray-600 mr-3" />
              <div>
                <p className="text-sm text-gray-500">Purpose for the Visit</p>
                <p className="font-semibold text-gray-800">{employee.purpose}</p>
              </div>
            </div>

            <div className="flex items-center p-3 bg-gray-50 rounded-lg">
              <MapPin className="w-5 h-5 text-gray-600 mr-3" />
              <div>
                <p className="text-sm text-gray-500">Location</p>
                <p className="font-semibold text-gray-800">{employee.location}</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="space-y-3"
          >
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleConfirmIdentity}
              className="w-full bg-gradient-to-r from-green-600 to-blue-600 text-white py-3 px-6 rounded-xl font-semibold hover:from-green-700 hover:to-blue-700 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              Confirm Identity & Check-in
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleNotMe}
              className="w-full border border-gray-300 text-gray-700 py-3 px-6 rounded-xl font-semibold hover:bg-gray-50 transition-all duration-300"
            >
              That Isn't Me
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default VerificationScreen;