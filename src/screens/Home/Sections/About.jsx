import React from 'react'
import SectionLayout from '../../../components/SectionLayout'
import { Box, Grid, Typography } from '@mui/material'
import SectionTitle from '../../../components/SectionTitle'
import { HERO_SECTION_IMAGE_URL } from '../../../utils/constants'

const About = () => {
    return (
        <SectionLayout sx={{
            py: 4
        }}
            id={'about'}
        >
            <Box sx={{
                minHeight: '80vh'
            }}>
                <SectionTitle sx={{
                    color: '#8975F2',
                    textAlign: 'center'
                }}>
                    About
                </SectionTitle>
                <Grid
                    container
                    spacing={4}
                    alignItems="center"
                >
                    {/* LEFT SECTION - Text */}
                    <Grid
                        item
                        xs={12}
                        md={6}
                        sx={{ textAlign: { xs: "center", md: "left" } }}
                    >
                        <Typography
                            variant="h6"
                            sx={{ fontWeight: "bold", mb: 2 }}
                        >
                            Creative Visual Designer
                        </Typography>
                        <Typography variant="body1">
                            Skilled in CorelDRAW, Photoshop, Illustrator, and Canva —
                            passionate about crafting impactful designs that bring ideas to life.
                        </Typography>
                    </Grid>

                    {/* RIGHT SECTION - Image */}
                    <Grid item xs={12} md={6}>
                        <Box
                            component="img"
                            src={HERO_SECTION_IMAGE_URL}
                            alt="Designer Illustration"
                            sx={{
                                width: "100%",
                                borderRadius: 2,
                                boxShadow: 3
                            }}
                        />
                    </Grid>
                </Grid>


            </Box>
        </SectionLayout>
    )
}

export default About