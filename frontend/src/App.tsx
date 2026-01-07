import { Routes, Route, Link } from "react-router-dom";
import { AppBar, Toolbar, Typography, Button, Container, Box } from "@mui/material";
import Home from "./pages/Home";
import Login from "./pages/Login";
import EventDetails from "./pages/EventDetails";
import AdminDashboard from "./pages/AdminDashboard";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "./store/store";
import { logout } from "./store/authSlice";
import { AnyAction, ThunkDispatch } from "@reduxjs/toolkit";

function App() {
  console.log("App component rendering");
  const { isLoggedIn, user } = useSelector((state: RootState) => state.auth);
  const dispatch = useDispatch<ThunkDispatch<RootState, unknown, AnyAction>>();

  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>
              Event Manager
            </Link>
          </Typography>
          <Button color="inherit" component={Link} to="/">Events</Button>
          {isLoggedIn ? (
            <>
              <Button color="inherit" component={Link} to="/admin">Dashboard</Button>
              <Button color="inherit" onClick={handleLogout}>Logout</Button>
              <Typography variant="subtitle2" sx={{ ml: 2 }}>{user?.username}</Typography>
            </>
          ) : (
            <Button color="inherit" component={Link} to="/login">Login</Button>
          )}
        </Toolbar>
      </AppBar>

      <Container sx={{ mt: 4 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/events/:id" element={<EventDetails />} />
          <Route path="/admin" element={<AdminDashboard />} />
        </Routes>
      </Container>
    </Box>
  );
}

export default App;
