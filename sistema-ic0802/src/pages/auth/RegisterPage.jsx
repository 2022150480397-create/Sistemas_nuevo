import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

import {
  Alert,
  Button,
  Card,
  CardContent,
  CircularProgress,
  Container,
  Stack,
  TextField,
  Typography,
  Box
} from "@mui/material";

export default function RegisterPage() {
  const navigate = useNavigate();
  const { register } = useAuth();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = ({ target }) => {
    const { name, value } = target;

    setForm((prev) => ({
      ...prev,
      [name]: value
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: ""
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!form.name.trim()) {
      newErrors.name = "Ingresa tu nombre";
    }

    if (!form.email.trim()) {
      newErrors.email = "Ingresa tu correo";
    } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(form.email)) {
      newErrors.email = "Correo inválido";
    }

    if (!form.password) {
      newErrors.password = "Ingresa una contraseña";
    } else if (form.password.length < 8) {
      newErrors.password = "Mínimo 8 caracteres";
    }

    if (form.password !== form.confirmPassword) {
      newErrors.confirmPassword = "Las contraseñas no coinciden";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const isValid = validateForm();
    if (!isValid) return;

    try {
      setLoading(true);
      setErrors({});

      await register({
        name: form.name,
        email: form.email,
        password: form.password
      });

      navigate("/login");
    } catch (error) {
      setErrors({ general: error.message || "No se pudo registrar" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 10 }}>
      <Card
        elevation={4}
        sx={{
          background: "#ffffff",
          border: "1px solid rgba(236,73,153,0.24)",
          borderRadius: 3,
          overflow: "hidden"
        }}
      >
        <Box sx={{ background: "#ec4899", p: 2, textAlign: "center" }}>
          <Typography variant="h4" fontWeight={700} sx={{ color: "#ffffff" }}>
            Crear cuenta
          </Typography>
          <Typography variant="body2" sx={{ color: "#ffe7f5", mt: 0.5 }}>
            Completa el formulario para registrarte
          </Typography>
        </Box>
        <CardContent sx={{ background: "#faf5fb" }}>
          <form onSubmit={handleSubmit} noValidate>
            <Stack spacing={3}>
              {errors.general && <Alert severity="error">{errors.general}</Alert>}

              <TextField
                label="Nombre"
                name="name"
                fullWidth
                autoComplete="name"
                value={form.name}
                onChange={handleChange}
                error={!!errors.name}
                helperText={errors.name}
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
                label="Correo electrónico"
                name="email"
                type="email"
                fullWidth
                autoComplete="email"
                value={form.email}
                onChange={handleChange}
                error={!!errors.email}
                helperText={errors.email}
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
                label="Contraseña"
                name="password"
                type="password"
                fullWidth
                autoComplete="new-password"
                value={form.password}
                onChange={handleChange}
                error={!!errors.password}
                helperText={errors.password}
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
                label="Confirmar contraseña"
                name="confirmPassword"
                type="password"
                fullWidth
                autoComplete="new-password"
                value={form.confirmPassword}
                onChange={handleChange}
                error={!!errors.confirmPassword}
                helperText={errors.confirmPassword}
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
                type="submit"
                variant="contained"
                size="large"
                fullWidth
                disabled={loading}
                sx={{
                  py: 1.5,
                  fontWeight: 700,
                  backgroundColor: "#ec4899",
                  color: "#ffffff",
                  '&:hover': { backgroundColor: '#db2777' }
                }}
              >
                {loading ? (
                  <CircularProgress size={24} color="inherit" />
                ) : (
                  "Registrarse"
                )}
              </Button>

              <Button
                onClick={() => navigate("/login")}
                sx={{ color: "#111827", textTransform: 'none' }}
              >
                ¿Ya tienes cuenta? Inicia sesión
              </Button>
            </Stack>
          </form>
        </CardContent>
      </Card>
    </Container>
  );
}