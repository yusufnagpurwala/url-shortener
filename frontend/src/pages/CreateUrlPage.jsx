// src/pages/CreateUrlPage.jsx
import React, { useState } from "react";
import {
  Box,
  Button,
  Container,
  TextField,
  Typography,
  Paper,
  CircularProgress,
  Snackbar,
  Alert,
} from "@mui/material";
import LinkIcon from "@mui/icons-material/Link";
import { useNavigate } from "react-router-dom";

export default function CreateUrlPage() {
  const [redirectURL, setRedirectURL] = useState("");
  const [loading, setLoading] = useState(false);
  const [alert, setAlert] = useState({ open: false, type: "success", message: "" });

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!redirectURL.trim()) {
      setAlert({ open: true, type: "error", message: "Please enter a URL!" });
      return;
    }

    setLoading(true);
    try {
      const token = localStorage.getItem("token");

      const res = await fetch("/api/url/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ redirectURL }),
      });

      const data = await res.json();

      if (res.ok) {
        setAlert({ open: true, type: "success", message: "URL shortened successfully!" });
        setRedirectURL("");

        // redirect after 1.5 seconds
        setTimeout(() => navigate("/"), 1500);
      } else {
        setAlert({ open: true, type: "error", message: data.message || "Something went wrong" });
      }
    } catch (error) {
      setAlert({ open: true, type: "error", message: error });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 8 }}>
      <Paper
        elevation={3}
        sx={{
          p: 4,
          borderRadius: 3,
          textAlign: "center",
        }}
      >
        <Typography variant="h4" fontWeight="bold" mb={2}>
          Create Short URL
        </Typography>
        <Typography variant="body2" color="text.secondary" mb={4}>
          Paste your long link below and get a short one instantly.
        </Typography>

        <Box
          component="form"
          onSubmit={handleSubmit}
          display="flex"
          flexDirection="column"
          gap={3}
          alignItems="center"
        >
          <TextField
            label="Enter your URL"
            fullWidth
            variant="outlined"
            value={redirectURL}
            onChange={(e) => setRedirectURL(e.target.value)}
            placeholder="https://example.com/your-long-link"
          />

          <Button
            type="submit"
            variant="contained"
            color="primary"
            size="large"
            startIcon={!loading && <LinkIcon />}
            disabled={loading}
            sx={{ borderRadius: 2, textTransform: "none", width: "100%" }}
          >
            {loading ? <CircularProgress size={24} color="inherit" /> : "Shorten URL"}
          </Button>
        </Box>
      </Paper>

      <Snackbar
        open={alert.open}
        autoHideDuration={2500}
        onClose={() => setAlert({ ...alert, open: false })}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert severity={alert.type} onClose={() => setAlert({ ...alert, open: false })}>
          {alert.message}
        </Alert>
      </Snackbar>
    </Container>
  );
}
