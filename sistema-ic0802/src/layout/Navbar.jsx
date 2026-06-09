import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Button,
  Box,
  Stack,
  useTheme,
  useMediaQuery
} from "@mui/material";

import MenuIcon from "@mui/icons-material/Menu";
import LoginIcon from "@mui/icons-material/Login";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import LogoutIcon from "@mui/icons-material/Logout";

import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar({ toggleDrawer, toggleCollapse }) {
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const { user, logout, isAuthenticated } = useAuth();

  const handleMenu = () => {
    if (isMobile) {
      toggleDrawer();
    } else {
      toggleCollapse();
    }
  };

  return (
    <AppBar
      position="fixed"
      sx={{
        backdropFilter: "blur(10px)",
        background: "linear-gradient(90deg, rgba(236,73,153,0.95), rgba(236,72,153,0.85))",
        zIndex: (theme) => theme.zIndex.drawer + 1
      }}
    >
      <Toolbar>

        {/* MENU BUTTON */}
        <IconButton
          color="inherit"
          edge="start"
          onClick={handleMenu}
          sx={{ mr: 2 }}
        >
          <MenuIcon />
        </IconButton>

        {/* TITLE */}
        <Typography
          variant="h6"
          sx={{ fontWeight: 600, cursor: "pointer" }}
          onClick={() => navigate("/")}
        >
          Desarrollo Web
        </Typography>

        <Box sx={{ flexGrow: 1 }} />

        {/* AUTH AREA */}
        <Stack direction="row" spacing={2} alignItems="center">
          {isAuthenticated ? (
            <>
              <Typography
                variant="body1"
                sx={{ cursor: "pointer", userSelect: "none" }}
                onClick={() => navigate("/crud")}
              >
                Hola, {user.name}
              </Typography>
              <Button
                color="inherit"
                startIcon={<LogoutIcon />}
                onClick={() => {
                  logout();
                  navigate("/login");
                }}
              >
                Cerrar sesión
              </Button>
            </>
          ) : (
            <>
              <Button
                color="inherit"
                startIcon={<LoginIcon />}
                onClick={() => navigate("/login")}
              >
                Login
              </Button>
              <Button
                variant="contained"
                startIcon={<PersonAddIcon />}
                onClick={() => navigate("/register")}
              >
                Sign Up
              </Button>
            </>
          )}
        </Stack>
      </Toolbar>
    </AppBar>
  );
}