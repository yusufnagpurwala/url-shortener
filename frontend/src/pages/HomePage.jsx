// src/pages/HomePage.jsx
import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  Container,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  Snackbar,
  Alert,
  CircularProgress,
} from "@mui/material";
import AddLinkIcon from "@mui/icons-material/AddLink";

export default function HomePage() {
  const [urls, setUrls] = useState([]);
  const [alert, setAlert] = useState({ open: false, type: "success", message: "" });
  const [loading, setLoading] = useState(true);
  const userName = localStorage.getItem('user');

  useEffect(() => {
    const fetchUrls = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await fetch("/api/url/getAll", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await res.json();
        console.log(data.urls)
        setUrls(data.urls || []);
      } catch (error) {
        console.error("Error fetching URLs:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchUrls();
  }, []);

  return (
    <Container sx={{ mt: 6 }}>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={4}>
        <Typography variant="h4" fontWeight="bold">
          Hello, {userName}
        </Typography>
        <Typography variant="h4" fontWeight="bold">
          Your Shortened URLs
        </Typography>
        <Button
          variant="contained"
          color="primary"
          startIcon={<AddLinkIcon />}
          onClick={() => (window.location.href = "/create-url")}
          sx={{ textTransform: "none", borderRadius: 2 }}
        >
          Create New URL
        </Button>
      </Box>

      {loading ? (
        <Box display="flex" justifyContent="center" alignItems="center" height="40vh">
          <CircularProgress />
        </Box>
      ) : urls.length === 0 ? (
        <Box textAlign="center" py={6}>
          <Typography variant="h6" color="text.secondary">
            😕 No URLs created yet.
          </Typography>
          <Typography variant="body2" color="text.secondary" mt={1}>
            Click “Create New URL” to start shortening links.
          </Typography>
        </Box>
      ) : (
        <TableContainer component={Paper} sx={{ borderRadius: 3, boxShadow: 3 }}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell sx={{ fontWeight: "bold" }}>#</TableCell>
                <TableCell sx={{ fontWeight: "bold" }}>Short ID</TableCell>
                <TableCell sx={{ fontWeight: "bold" }}>Redirect URL</TableCell>
                <TableCell sx={{ fontWeight: "bold" }}>Clicks</TableCell>
                <TableCell sx={{ fontWeight: "bold" }} align="center"><strong>Visit</strong></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {urls.map((url, index) => (
                <TableRow key={url.shortId} hover>
                  <TableCell>{index + 1}</TableCell>
                  <TableCell>
                    <Typography
                      variant="body2"
                      sx={{
                        color: "primary.main",
                        fontWeight: 600,
                        cursor: "pointer",
                      }}
                      onClick={() =>{
                        const shortUrl = `${window.location.origin}/api/url/${url.shortId}`;
                        navigator.clipboard.writeText(shortUrl);
                        setAlert({ open: true, type: "success", message: "Short URL copied!" });
                      }}
                      title="Click to copy"
                    >
                      {url.shortId}
                    </Typography>
                  </TableCell>
                  <TableCell
                    sx={{
                      wordBreak: "break-word",
                      maxWidth: 250,
                    }}
                  >
                    <a
                      href={url.redirectURL}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: "#1976d2", textDecoration: "none" }}
                    >
                      {url.redirectURL}
                    </a>
                  </TableCell>
                  <TableCell>{url.visitHistory?.length || 0}</TableCell>
                  <TableCell align="center">
                    <Button
                      variant="outlined"
                      size="small"
                      href={`${window.location.origin}/api/url/${url.shortId}`}
                      target="_blank"
                    >
                      Visit
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      <Snackbar
        open={alert.open}
        autoHideDuration={2000}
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
