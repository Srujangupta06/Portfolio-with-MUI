import { Typography } from '@mui/material'

const SectionTitle = ({children,sx}) => {
    return (
        <Typography variant='h4' sx={{...sx}}>{children}</Typography>
    )
}

export default SectionTitle