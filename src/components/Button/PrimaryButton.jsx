import { Button } from "@mui/material"

const PrimaryButton = ({ children, sx,variant,startIcon,endIcon,onClick,type}) => {
    return (
        <Button
            variant={variant ? variant : 'contained'}
            startIcon={startIcon}
            endIcon={endIcon}
            disableElevation
            type={type?type:'button'}
            sx={{
                textTransform:'none',
                ...sx
            }}
            onClick={onClick}
        >
            {children}
        </Button>
    )
}

export default PrimaryButton