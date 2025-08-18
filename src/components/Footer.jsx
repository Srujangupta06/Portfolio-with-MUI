import {
    Box,
    Typography,
    Stack,
    IconButton,
    Divider,
  } from "@mui/material";
  import { Facebook, Instagram, Twitter } from "@mui/icons-material";
  
  const Footer = () => {
    return (
      <Box
        component="footer"
        sx={{
          px: { xs: 2, sm: 2, md: 4, lg: 10, xl: 16 },
          py: 3,
          bgcolor: "#f8f9fa",
          borderTop: "1px solid #e0e0e0",
        }}
      >
        {/* Top Section */}
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          {/* Logo */}
          <Typography
            variant="h6"
            sx={{
              fontFamily: "Space Grotesk, sans-serif",
              fontWeight: 700,
              letterSpacing: "1px",
              color: "#111",
            }}
          >
            Logo
          </Typography>
  
          {/* Socials */}
          <Stack
            direction="row"
            spacing={2}
            alignItems="center"
            sx={{ mt: { xs: 2, sm: 0 } }}
          >
            <IconButton
              href="#"
              sx={{
                color: "#111",
                "&:hover": { color: "#8975F2" },
              }}
            >
              <Facebook />
            </IconButton>
            <IconButton
              href="#"
              sx={{
                color: "#111",
                "&:hover": { color: "#8975F2" },
              }}
            >
              <Instagram />
            </IconButton>
            <IconButton
              href="#"
              sx={{
                color: "#111",
                "&:hover": { color: "#8975F2" },
              }}
            >
              <Twitter />
            </IconButton>
          </Stack>
        </Box>
  
        {/* Divider */}
        <Divider sx={{ my: 2 }} />
  
        {/* Bottom Section */}
        <Stack
          direction={{ xs: "column", sm: "row" }}
          justifyContent="space-between"
          alignItems="center"
          spacing={1}
        >
          <Typography variant="body2" color="text.secondary">
            © No copyrights — feel free to copy.
          </Typography>
          <Typography
            variant="body2"
            sx={{ color: "#8975F2", fontWeight: 500 }}
          >
            Developed by Srujan Kandakurthi
          </Typography>
        </Stack>
      </Box>
    );
  };
  
  export default Footer;
  