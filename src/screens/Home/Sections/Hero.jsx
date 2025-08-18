import { Box, Grid, Stack, Typography, useMediaQuery, useTheme } from '@mui/material'
import React from 'react'
import { Typewriter } from 'react-simple-typewriter'
import EastIcon from '@mui/icons-material/East'
import FileDownloadIcon from '@mui/icons-material/FileDownload'
import PrimaryButton from '../../../components/Button/PrimaryButton'
import { HERO_SECTION_IMAGE_URL, USER_FULL_NAME, USER_ROLE } from '../../../utils/constants'
import SectionLayout from '../../../components/SectionLayout'

const Hero = () => {
    const theme = useTheme()
    const isMobile = useMediaQuery(theme.breakpoints.down("sm"))

    // Get longest role to set minWidth dynamically
    const longestRole = USER_ROLE.reduce((a, b) => a.length > b.length ? a : b, "")
    return (
        <SectionLayout id='hero'>
            <Grid
                container
                alignItems="center"
                justifyContent="space-between"
                sx={{ minHeight: '91vh', py: { xs: 6, md: 8 }, px: { xs: 2, md: 6 } }}
            >
                {/* LEFT SECTION */}
                <Grid item xs={12} md={7} 
                sx={{
                    alignItems:{xs:'center',md:'flex-start'}
                }}>
                    <Typography
                        variant="h5"
                        sx={{ fontSize: { xs: '22px', md: '28px' }, mb: 2 }}
                    >
                        Hi, I'm {USER_FULL_NAME}
                    </Typography>

                    <Box sx={{ minWidth: `${longestRole.length}ch` }}>
                        <Typography
                            variant="h2"
                            sx={{
                                fontFamily: 'Space Grotesk',
                                fontSize: { xs: '32px', sm: '42px', md: '54px' },
                                lineHeight: 1.2,
                                background: "linear-gradient(90deg, #4285F4, #9B72CB, #D96570, #FFCC70)",
                                WebkitBackgroundClip: "text",
                                WebkitTextFillColor: "transparent",
                                mb: 4,
                                fontWeight:400
                            }}
                        >
                            <Typewriter
                                words={USER_ROLE}
                                loop={0}
                                cursor
                                cursorStyle="|"
                                typeSpeed={70}
                                deleteSpeed={50}
                                delaySpeed={1000}
                            />
                        </Typography>
                    </Box>

                    {/* BUTTONS */}
                    <Stack
                        direction={ 'row'}
                        spacing={isMobile ? 2 : 4}
                        sx={{ width: isMobile ? "100%" : "auto",
                            alignItems:{xs:'center',md:'flex-start'}
                         }}
                    >
                        <PrimaryButton
                            variant="outlined"
                            sx={{
                                border: '1px solid #8975F2',
                                bgcolor: '#fff',
                                color: '#8975F2',
                                borderRadius: '8px',
                                px: 4,
                                py: 1.5,
                                width: isMobile ? "100%" : "auto"
                            }}
                            endIcon={<EastIcon />}
                            
                        >
                            Explore
                        </PrimaryButton>

                        <PrimaryButton
                            variant="contained"
                            endIcon={<FileDownloadIcon />}
                            sx={{
                                border: '1px solid #8975F2',
                                bgcolor: '#8975F2',
                                color: '#fff',
                                borderRadius: '8px',
                                px: 4,
                                py: 1.5,
                                width: isMobile ? "100%" : "auto"
                            }}
                        >
                            Resume
                        </PrimaryButton>
                    </Stack>
                </Grid>

                {/* RIGHT SECTION */}
                {!isMobile && (
                    <Grid item xs={12} md={4} borderRadius={6} sx={{ textAlign: "center" }}>
                        <Box
                            component="img"
                            alt="hero image"
                            src={HERO_SECTION_IMAGE_URL}
                            sx={{
                                height: { sm: '280px', md: '350px', lg: '450px' },
                                maxWidth: "100%",
                                borderRadius: 'inherit',
                                objectFit: "cover",
                                boxShadow: "0 8px 24px rgba(0,0,0,0.1)"
                            }}
                            loading='lazy'
                        />
                    </Grid>
                )}
            </Grid>
        </SectionLayout>
    )
}

export default Hero
