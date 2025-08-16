import { Box } from "@mui/material"

const SectionLayout = ({ children, sx,id }) => {
    return (
        <Box id={id} sx={{
            px: { xs: 2, sm: 2, md: 4, lg: 10, xl: 16 }, ...sx
        }}>
            {children}
        </Box>
    )
}

export default SectionLayout