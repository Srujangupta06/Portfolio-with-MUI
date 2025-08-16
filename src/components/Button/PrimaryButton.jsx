import { Button } from "@mui/material"

const PrimaryButton = ({ children, sx,variant,startIcon,endIcon }) => {
    return (
        <Button
            variant={variant ? variant : 'contained'}
            startIcon={startIcon}
            endIcon={endIcon}
            disableElevation
            sx={{
                textTransform:'none',
                ...sx
            }}
        >
            {children}
        </Button>
    )
}

export default PrimaryButton