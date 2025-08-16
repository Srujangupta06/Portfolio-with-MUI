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
    useTheme
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import React, { useState } from "react";
import CloseIcon from '@mui/icons-material/Close';
const Header = () => {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
    const isTablet = useMediaQuery(theme.breakpoints.between("sm", "md"));
    const isDesktop = useMediaQuery(theme.breakpoints.up("lg"));

    const [openDrawer, setOpenDrawer] = useState(false);

    const navItems = [
        { id: 1, name: "Home", route: "#home" },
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
                    alignItems: 'center'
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
                {!isMobile && (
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
                                component="a"
                                href={item.route}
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
                )}
            </Toolbar>
        </AppBar>
    );
};

export default Header;
