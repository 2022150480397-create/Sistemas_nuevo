import {
  Grid,
  Card,
  CardContent,
  Typography,
  Chip,
  Box,
  Avatar,
  Stack,
  Divider,
} from "@mui/material";
import EmailIcon from "@mui/icons-material/Email";
import BadgeIcon from "@mui/icons-material/Badge";
import SchoolIcon from "@mui/icons-material/School";
import PageContainer from "../../components/common/PageContainer";

const integrantes = [
  {
    nombre: "Karla Gerardo Faustino",
    matricula: "220810001",
    carrera: "Ingeniería en Sistemas Computacionales",
    correo: "karla@tesjo.edu.mx",
    rol: "Líder de Proyecto",
    descripcion:
      "Líder dedicada en el diseño del sistema y la coordinación del equipo. Enfocada en crear una experiencia rosa, clara y funcional.",
    color: "#ec4899",
  },
  {
    nombre: "Alexandra Hinojosa Becerril",
    matricula: "220810002",
    carrera: "Ingeniería en Sistemas Computacionales",
    correo: "alexandra@tesjo.edu.mx",
    rol: "Frontend Developer",
    descripcion:
      "Especialista en interfaces y experiencia de usuario. Responsable de la apariencia y el flujo visual del proyecto.",
    color: "#fb7185",
  },
  {
    nombre: "Fatima Hurtado Rodriguez",
    matricula: "220810003",
    carrera: "Ingeniería en Sistemas Computacionales",
    correo: "fatima@tesjo.edu.mx",
    rol: "QA & Diseño",
    descripcion:
      "Encargada de la calidad, pruebas y el estilo visual. Garantiza que todo funcione bien y se vea rosa y bonito.",
    color: "#f472b6",
  },
  {
    nombre: "Sebastian Alvarez Narciso",
    matricula: "220810004",
    carrera: "Ingeniería en Sistemas Computacionales",
    correo: "sebastian@tesjo.edu.mx",
    rol: "Backend Developer",
    descripcion:
      "Responsable de la lógica del servidor y la conexión de datos. Asegura que el sistema funcione fiable tras bambalinas.",
    color: "#db2777",
  },
];

function getInitials(nombre) {
  return nombre
    .split(" ")
    .slice(0, 2)
    .map((n) => n[0])
    .join("")
    .toUpperCase();
}

function IntegranteCard({ integrante }) {
  return (
    <Card
      elevation={3}
      sx={{
        height: "100%",
        borderRadius: 3,
        transition: "transform 0.25s, box-shadow 0.25s",
        "&:hover": { transform: "translateY(-6px)", boxShadow: "0 12px 30px rgba(0,0,0,0.15)" },
        borderTop: `4px solid ${integrante.color}`,
      }}
    >
      <CardContent>
        <Stack alignItems="center" spacing={1} sx={{ mb: 2, mt: 1 }}>
          <Avatar
            sx={{
              width: 88,
              height: 88,
              fontSize: "1.8rem",
              fontWeight: 700,
              bgcolor: integrante.color,
              boxShadow: `0 4px 16px ${integrante.color}55`,
            }}
          >
            {getInitials(integrante.nombre)}
          </Avatar>
          <Typography variant="h6" fontWeight={700} textAlign="center">
            {integrante.nombre}
          </Typography>
          <Chip
            label={integrante.rol}
            size="small"
            sx={{
              bgcolor: `${integrante.color}18`,
              color: integrante.color,
              fontWeight: 600,
              border: `1px solid ${integrante.color}44`,
            }}
          />
        </Stack>

        <Divider sx={{ my: 1.5 }} />

        <Stack spacing={1} sx={{ mb: 2 }}>
          <Stack direction="row" alignItems="center" spacing={1}>
            <BadgeIcon fontSize="small" sx={{ color: "text.secondary" }} />
            <Typography variant="body2" color="text.secondary">Matrícula:</Typography>
            <Typography variant="body2" fontWeight={600}>{integrante.matricula}</Typography>
          </Stack>
          <Stack direction="row" alignItems="flex-start" spacing={1}>
            <SchoolIcon fontSize="small" sx={{ color: "text.secondary", mt: 0.3 }} />
            <Typography variant="body2" color="text.secondary">{integrante.carrera}</Typography>
          </Stack>
          <Stack direction="row" alignItems="flex-start" spacing={1}>
            <EmailIcon fontSize="small" sx={{ color: "text.secondary", mt: 0.3 }} />
            <Typography variant="body2" color="text.secondary" sx={{ wordBreak: "break-all" }}>
              {integrante.correo}
            </Typography>
          </Stack>
        </Stack>

        <Divider sx={{ my: 1.5 }} />

        <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7 }}>
          {integrante.descripcion}
        </Typography>
      </CardContent>
    </Card>
  );
}

export default function Equipo() {
  return (
    <PageContainer title="Equipo de Trabajo">
      <Typography variant="body1" color="text.secondary" sx={{ mb: 4, maxWidth: 600 }}>
        Conoce a los integrantes del equipo IC-0802 que desarrollaron este proyecto
        para la asignatura de Programación Web — TESJO.
      </Typography>
      <Grid container spacing={3}>
        {integrantes.map((integrante) => (
          <Grid item xs={12} sm={6} lg={3} key={integrante.matricula}>
            <IntegranteCard integrante={integrante} />
          </Grid>
        ))}
      </Grid>
    </PageContainer>
  );
}
