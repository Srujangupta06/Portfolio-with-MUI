import {
    AppBar,
    Box,
    Toolbar,
    Typography,
    IconButton,
    Drawer,
    List,
    ListItem,
    ListItemText,
    useMediaQuery,
    useTheme,
  } from "@mui/material";
  import MenuIcon from "@mui/icons-material/Menu";
  import CloseIcon from "@mui/icons-material/Close";
  import React, { useState } from "react";
  import AnchorLink from "react-anchor-link-smooth-scroll";
  
  const Header = () => {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
    const isTablet = useMediaQuery(theme.breakpoints.between("sm", "md"));
  
    const [openDrawer, setOpenDrawer] = useState(false);
  
    const navItems = [
      { id: 1, name: "Home", route: "#hero" },
      { id: 2, name: "About", route: "#about" },
      { id: 3, name: "Work", route: "#work" },
      { id: 4, name: "Contact", route: "#contact" },
    ];
  
    return (
      <AppBar
        position="sticky"
        sx={{
          bgcolor: "white",
          px: { xs: 2, sm: 2, md: 4, lg: 10, xl: 16 },
          boxShadow: "none",
          borderBottom: "1px solid #eee",
        }}
      >
        <Toolbar
          sx={{
            color: "#000",
            display: "flex",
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
            }}
          >
            Logo
          </Typography>
  
          {/* Desktop / Tablet Nav Links */}
          {!isMobile ? (
            <Box
              component="nav"
              sx={{
                display: "flex",
                gap: isTablet ? 2 : 4,
              }}
            >
              {navItems.map((item) => (
                <Typography
                  key={item.id}
                  component={AnchorLink}
                  href={item.route}
                  offset="80"
                  sx={{
                    fontSize: "16px",
                    cursor: "pointer",
                    fontFamily: "Poppins, sans-serif",
                    color: "#000",
                    textDecoration: "none",
                    "&:hover": { color: "#8975F2" },
                  }}
                >
                  {item.name}
                </Typography>
              ))}
            </Box>
          ) : (
            // Mobile Menu Icon
            <IconButton onClick={() => setOpenDrawer(true)}>
              <MenuIcon />
            </IconButton>
          )}
  
          {/* Mobile Drawer */}
          <Drawer
            anchor="right"
            open={openDrawer}
            onClose={() => setOpenDrawer(false)}
          >
            <Box
              sx={{
                width: 250,
                p: 2,
                display: "flex",
                flexDirection: "column",
                gap: 2,
              }}
            >
              {/* Close button */}
              <IconButton
                sx={{ alignSelf: "flex-end" }}
                onClick={() => setOpenDrawer(false)}
              >
                <CloseIcon />
              </IconButton>
  
              {/* Drawer Links */}
              <List>
                {navItems.map((item) => (
                  <ListItem
                    button
                    key={item.id}
                    component={AnchorLink}
                    href={item.route}
                    offset="80"
                    onClick={() => setOpenDrawer(false)} // close drawer after click
                  >
                    <ListItemText
                      primary={item.name}
                      primaryTypographyProps={{
                        fontFamily: "Poppins, sans-serif",
                        fontSize: "16px",
                      }}
                    />
                  </ListItem>
                ))}
              </List>
            </Box>
          </Drawer>
        </Toolbar>
      </AppBar>
    );
  };
  
  export default Header;
  