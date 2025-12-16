import { createContext, useContext, useState } from "react";

export interface Employee {
  id: number;
  name: string;
  email: string;
  department: string;
  designation: string;
}

interface EmployeeContextType {
  employees: Employee[];
  addEmployee: (employee: Omit<Employee, "id">) => void;
  deleteEmployee: (id: number) => void;
}

const EmployeeContext = createContext<EmployeeContextType | null>(null);

export const EmployeeProvider = ({ children }: { children: JSX.Element }) => {
  const [employees, setEmployees] = useState<Employee[]>([
    {
      id: 1,
      name: "John Doe",
      email: "john@company.com",
      department: "HR",
      designation: "Manager",
    },
  ]);

  const addEmployee = (employee: Omit<Employee, "id">) => {
    setEmployees((prev) => [
      ...prev,
      { ...employee, id: prev.length + 1 },
    ]);
  };

  const deleteEmployee = (id: number) => {
    setEmployees((prev) => prev.filter((emp) => emp.id !== id));
  };

  return (
    <EmployeeContext.Provider
      value={{ employees, addEmployee, deleteEmployee }}
    >
      {children}
    </EmployeeContext.Provider>
  );
};

export const useEmployees = () => {
  const context = useContext(EmployeeContext);
  if (!context) {
    throw new Error("useEmployees must be used within EmployeeProvider");
  }
  return context;
};
