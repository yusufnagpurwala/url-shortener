import { AppBar, Toolbar, Typography, Button } from "@mui/material";
import { Link } from "react-router-dom";
import { logout } from "../utils/auth";

export default function Navbar() {
  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          ShortURL
        </Typography>
        <Button color="inherit" component={Link} to="/">Home</Button>
        <Button color="inherit" onClick={logout}>logout</Button>
      </Toolbar>
    </AppBar>
  );
}
