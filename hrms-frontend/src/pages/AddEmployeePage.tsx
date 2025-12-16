import {
  Box,
  Typography,
  TextField,
  Button,
  Grid,
  Paper,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import AppLayout from "../components/AppLayout";
import { useEmployees } from "../context/EmployeeContext";

function AddEmployeePage() {
  const navigate = useNavigate();
  const { addEmployee } = useEmployees();

  const [employee, setEmployee] = useState({
    name: "",
    email: "",
    department: "",
    designation: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmployee({
      ...employee,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // BASIC VALIDATION
    if (
      !employee.name ||
      !employee.email ||
      !employee.department ||
      !employee.designation
    ) {
      alert("Please fill all fields");
      return;
    }

    addEmployee(employee); // ✅ THIS WAS THE KEY PART
    navigate("/employees");
  };

  return (
    <AppLayout>
      <Paper sx={{ p: 4, maxWidth: 700 }}>
        <Typography variant="h5" sx={{ mb: 3 }}>
          Add Employee
        </Typography>

        {/* FORM MUST HAVE onSubmit */}
        <Box component="form" onSubmit={handleSubmit}>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Full Name"
                name="name"
                value={employee.name}
                onChange={handleChange}
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Email"
                name="email"
                value={employee.email}
                onChange={handleChange}
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Department"
                name="department"
                value={employee.department}
                onChange={handleChange}
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Designation"
                name="designation"
                value={employee.designation}
                onChange={handleChange}
              />
            </Grid>

            <Grid item xs={12}>
              {/* BUTTON MUST BE type="submit" */}
              <Button type="submit" variant="contained">
                Save Employee
              </Button>
            </Grid>
          </Grid>
        </Box>
      </Paper>
    </AppLayout>
  );
}

export default AddEmployeePage;
