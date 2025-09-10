import React, { createContext, useContext, useState } from 'react';

interface Employee {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  checkInTime?: string;
  purpose?: string;
  location?: string;
}

interface EmployeeContextType {
  employee: Employee | null;
  setEmployee: (employee: Employee | null) => void;
  selectedSeat: string | null;
  setSelectedSeat: (seat: string | null) => void;
}

const EmployeeContext = createContext<EmployeeContextType | undefined>(undefined);

export const useEmployee = () => {
  const context = useContext(EmployeeContext);
  if (context === undefined) {
    throw new Error('useEmployee must be used within an EmployeeProvider');
  }
  return context;
};

export const EmployeeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [employee, setEmployee] = useState<Employee | null>(null);
  const [selectedSeat, setSelectedSeat] = useState<string | null>(null);

  return (
    <EmployeeContext.Provider value={{ employee, setEmployee, selectedSeat, setSelectedSeat }}>
      {children}
    </EmployeeContext.Provider>
  );
};