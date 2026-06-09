import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Stack,
  Card,
  CardContent,
  Chip
} from "@mui/material";

import BoltIcon from "@mui/icons-material/Bolt";
import SensorsIcon from "@mui/icons-material/Sensors";
import SecurityIcon from "@mui/icons-material/Security";
import DeviceHubIcon from "@mui/icons-material/DeviceHub";
import GasMeterIcon from "@mui/icons-material/GasMeter";
import ThermostatIcon from "@mui/icons-material/Thermostat";
import WaterDropIcon from "@mui/icons-material/WaterDrop";
import { useNavigate } from "react-router-dom";

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <Box sx={{ background: "#18051d", minHeight: "100vh", color: "#fdf4ff" }}>

      {/* HERO SECTION */}
      <Box
        sx={{
          background:
            "radial-gradient(circle at 20% 20%, rgba(236,73,153,0.35), transparent 30%), radial-gradient(circle at 80% 0%, rgba(236,73,153,0.25), transparent 35%), linear-gradient(180deg, #46143d 0%, #22091d 100%)",
          py: { xs: 10, md: 16 }
        }}
      >
        <Container>
          <Grid container spacing={6} alignItems="center">

            {/* TEXT */}
            <Grid item xs={12} md={6}>
              <Stack spacing={4}>

                <Chip
                  label="PÁGINA DE INICIO"
                  sx={{
                    width: "fit-content",
                    background: "rgba(236,73,153,0.22)",
                    color: "#ffffff",
                    border: "1px solid rgba(236,73,153,0.5)"
                  }}
                />

                <Typography
                  variant="h2"
                  sx={{
                    fontWeight: 700,
                    fontSize: { xs: "2.2rem", md: "3rem" },
                    lineHeight: 1.1,
                    color: "#ffffff"
                  }}
                >
                  Bienvenidas Mi sistema 💕
                </Typography>

                <Typography
                  variant="h6"
                  sx={{ maxWidth: 520, color: "#f7dfec" }}
                >
                  Somos el equipo IC-0802 de la carrera de ISC en el TESJO. Este es nuestro proyecto de Programación Web. ¡Gracias por visitarlo!
                </Typography>

                <Stack direction="row" spacing={2} flexWrap="wrap">
                  <Button
                    variant="contained"
                    size="large"
                    startIcon={<BoltIcon />}
                    sx={{ backgroundColor: "#ec4899", color: "white" }}
                    onClick={() => navigate("/crud")}
                  >
                    Abrir Dashboard
                  </Button>

                  <Button
                    variant="outlined"
                    size="large"
                    sx={{
                      color: "#ffffff",
                      borderColor: "rgba(236,73,153,0.7)"
                    }}
                  >
                    Ver más...
                  </Button>
                </Stack>
              </Stack>
            </Grid>

            {/* IOT VISUAL CARD */}
            <Grid item xs={12} md={6}>
              <Card
                sx={{
                  background: "rgba(255,255,255,0.06)",
                  backdropFilter: "blur(10px)",
                  borderRadius: 4,
                  border: "1px solid rgba(236,73,153,0.18)"
                }}
              >
                <CardContent>
                  <Stack spacing={3}>

                    <Typography variant="h6" sx={{ color: "#ffd6eb" }}>
                      Datos
                    </Typography>

                    <Grid container spacing={2}>

                      <Grid item xs={12} sm={6}>
                        <SensorCard
                          icon={<GasMeterIcon sx={{ color: "#ec4899" }} />}
                          label="Usuarios"
                          value="50,000"
                        />
                      </Grid>

                    </Grid>

                  </Stack>
                </CardContent>
              </Card>
            </Grid>

          </Grid>
        </Container>
      </Box>

      {/* FEATURES */}
      <Container sx={{ py: 10 }}>
        <Grid container spacing={4}>

          <Grid item xs={12} md={4}>
            <FeatureCard
              icon={<SensorsIcon sx={{ fontSize: 40, color: "#ec4899" }} />}
              title="Visual rosa"
              text="Un diseño cálido y femenino que resalta la información clave con estilo." 
            />
          </Grid>

        </Grid>
      </Container>

    </Box>
  );
}

/* SENSOR STATUS CARD */
function SensorCard({ icon, label, value }) {
  return (
    <Card
      sx={{
        background: "rgba(255,255,255,0.04)",
        textAlign: "center",
        borderRadius: 3
      }}
    >
      <CardContent>
        <Stack spacing={1} alignItems="center">
          {icon}
          <Typography variant="body2" sx={{ opacity: 0.7 }}>
            {label}
          </Typography>
          <Typography variant="h6" fontWeight={600}>
            {value}
          </Typography>
        </Stack>
      </CardContent>
    </Card>
  );
}

/* FEATURE CARD */
function FeatureCard({ icon, title, text }) {
  return (
    <Card
      sx={{
        height: "100%",
        background: "rgba(255,255,255,0.04)",
        borderRadius: 4,
        transition: "0.3s",
        '&:hover': { transform: 'translateY(-6px)' }
      }}
    >
      <CardContent>
        <Stack spacing={2} alignItems="center" textAlign="center">
          {icon}
          <Typography variant="h6" fontWeight={600}>
            {title}
          </Typography>
          <Typography variant="body2" sx={{ opacity: 0.7 }}>
            {text}
          </Typography>
        </Stack>
      </CardContent>
    </Card>
  );
}
