import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

import {
  Container,
  Card,
  CardContent,
  TextField,
  Button,
  Typography,
  Stack,
  Alert,
  Box
} from "@mui/material";

export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const newErrors = {};

    if (!form.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(form.email)) {
      newErrors.email = "Invalid email address";
    }

    if (!form.password) {
      newErrors.password = "Password is required";
    } else if (form.password.length < 6) {
      newErrors.password = "Password must contain at least 6 characters";
    }

    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: ""
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    try {
      setLoading(true);
      setErrors({});

      await login(form);
      navigate("/crud");
    } catch (error) {
      setErrors({ general: error.message || "Usuario o contraseña incorrectos" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 10 }}>
      <Card
        elevation={4}
        sx={{
          borderRadius: 4,
          overflow: "hidden",
          background: "#ffffff",
          border: "1px solid rgba(236,73,153,0.24)"
        }}
      >
        <Box sx={{ background: "#ec4899", py: 3, textAlign: "center" }}>
          <Typography variant="h4" fontWeight="bold" sx={{ color: "#ffffff" }}>
            Login
          </Typography>
          <Typography variant="body2" sx={{ color: "#ffe7f5", mt: 0.5 }}>
            Ingresa tus datos para acceder
          </Typography>
        </Box>

        <CardContent sx={{ background: "#faf5fb", p: 4 }}>
          <form onSubmit={handleSubmit} noValidate>
            <Stack spacing={3}>
              {errors.general && <Alert severity="error">{errors.general}</Alert>}

              <TextField
                label="Email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                error={Boolean(errors.email)}
                helperText={errors.email}
                fullWidth
                autoComplete="email"
                InputLabelProps={{ sx: { color: "#111827" } }}
                sx={{
                  backgroundColor: "#ffffff",
                  borderRadius: 2,
                  input: { color: "#111827" },
                  '.MuiOutlinedInput-root': {
                    '& fieldset': { borderColor: '#e5e7eb' },
                    '&:hover fieldset': { borderColor: '#ec4899' },
                    '&.Mui-focused fieldset': { borderColor: '#ec4899' }
                  },
                  '& .MuiFormHelperText-root': { color: '#9d174d' }
                }}
              />

              <TextField
                label="Password"
                name="password"
                type="password"
                value={form.password}
                onChange={handleChange}
                error={Boolean(errors.password)}
                helperText={errors.password}
                fullWidth
                autoComplete="current-password"
                InputLabelProps={{ sx: { color: "#111827" } }}
                sx={{
                  backgroundColor: "#ffffff",
                  borderRadius: 2,
                  input: { color: "#111827" },
                  '.MuiOutlinedInput-root': {
                    '& fieldset': { borderColor: '#e5e7eb' },
                    '&:hover fieldset': { borderColor: '#ec4899' },
                    '&.Mui-focused fieldset': { borderColor: '#ec4899' }
                  },
                  '& .MuiFormHelperText-root': { color: '#9d174d' }
                }}
              />

              <Button
                variant="contained"
                type="submit"
                size="large"
                fullWidth
                disabled={loading}
                sx={{
                  py: 1.5,
                  fontWeight: "bold",
                  borderRadius: 2,
                  backgroundColor: "#ec4899",
                  color: "#ffffff",
                  '&:hover': { backgroundColor: '#db2777' }
                }}
              >
                {loading ? "Accediendo..." : "Ingresar"}
              </Button>
            </Stack>
          </form>
        </CardContent>
      </Card>
    </Container>
  );
}