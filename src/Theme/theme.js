import { createTheme } from "@mui/material/styles";

const theme = createTheme({
    typography: {
        fontFamily: "Poppins, Roboto, Space Grotesk, Raleway, sans-serif",

        // Headings
        h1: {
            fontFamily: "Poppins, sans-serif",
            fontSize: "clamp(2.5rem, 6vw, 4rem)",
        },
        h2: {
            fontFamily: "Space Grotesk, sans-serif",
            fontSize: "clamp(2rem, 5vw, 3.5rem)",

        },
        h3: {
            fontFamily: "Poppins, sans-serif",
            fontSize: "clamp(1.75rem, 4vw, 3rem)",
        },
        h4: {
            fontFamily: "Space Grotesk, sans-serif",
            fontSize: "clamp(1.5rem, 3.5vw, 2.25rem)",

        },
        h5: {
            fontFamily: "Raleway, sans-serif",
            fontSize: "clamp(1.25rem, 3vw, 1.75rem)",

        },
        h6: {
            fontFamily: "Roboto, sans-serif",
            fontSize: "clamp(1.1rem, 2.5vw, 1.5rem)",

        },

        // Body
        body1: {
            fontFamily: "Roboto, sans-serif",
            fontSize: "clamp(1rem, 2vw, 1.25rem)",
            lineHeight: 1.6,
        },
        subtitle1: {
            fontFamily: "Raleway, sans-serif",
            fontSize: "clamp(0.9rem, 1.5vw, 1.1rem)",
        },
    },
    
});

export default theme;
