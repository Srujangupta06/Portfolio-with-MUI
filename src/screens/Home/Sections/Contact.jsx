import React, { useState } from 'react'
import SectionLayout from '../../../components/SectionLayout'
import SectionTitle from '../../../components/SectionTitle'
import { Box, Button, Dialog, Drawer, Grid, IconButton, Stack, TextField, Typography } from '@mui/material'
import { CONTACT_SECTION_IMG_URL } from '../../../utils/constants'
import PrimaryButton from '../../../components/Button/PrimaryButton'
import InstagramIcon from '@mui/icons-material/Instagram';
import XIcon from '@mui/icons-material/X';
import EmailIcon from '@mui/icons-material/Email';
import CancelIcon from '@mui/icons-material/Cancel';


const Contact = () => {
    const [open, setOpen] = useState(false);
    const [userInfo, setUserInfo] = useState({
        fullName: '',
        email: '',
        contactNumber: '',
        description: ''
    })


    const onHandleContactFormSubmit = (e) => {
        e.preventDefault()
        console.log(userInfo)
    }

    return (
        <SectionLayout sx={{
            py: 4,
            minHeight: '90vh'
        }}
            id={'contact'}>
            <SectionTitle sx={{
                color: '#8975F2',
                textAlign: 'center',
                mb: 2
            }}>
                Contact
            </SectionTitle>
            <Box sx={{
                display: 'flex',
                justifyContent: 'space-between',
                gap: 4,
                mt: 8
            }}>
                {/* LEFT SECTION */}
                <Box sx={{
                    width: {
                        xs: '100%',
                        md: '50%'
                    }
                }}>
                    <Box
                        component={'img'}
                        alt='contact'
                        src={CONTACT_SECTION_IMG_URL}
                        sx={{
                            height: { sm: '280px', md: '350px', lg: '450px' },
                            maxWidth: '100%'
                        }}
                        loading='lazy'
                    />
                </Box>
                {/* RIGHT SECTION */}
                <Box sx={{
                    width: {
                        xs: '100%',
                        md: '50%'
                    }
                }}>
                    <Typography
                        variant="body1"
                        color="text.secondary"
                        sx={{
                            fontFamily: "Poppins",
                            fontSize: "20px",
                            lineHeight: 1.7,
                        }}
                    >
                        Currently <span style={{ color: "#8975F2", fontWeight: 600 }}>available</span> for exciting{" "}
                        <span style={{ color: "#8975F2", fontWeight: 600 }}>projects</span> — let’s create something amazing together!{" "}
                        <span style={{ fontWeight: 600, color: "#000" }}>Contact me anytime</span>
                    </Typography>
                    <Stack direction="row" spacing={2} my={3}>
                        {/* Instagram */}
                        <IconButton
                            sx={{
                                color: "#8975F2",
                            }}
                        >
                            <InstagramIcon fontSize="medium" />
                        </IconButton>

                        {/* X (Twitter) */}
                        <IconButton
                            sx={{
                                color: "#8975F2",
                            }}
                        >
                            <XIcon fontSize="medium" />
                        </IconButton>

                        {/* Email */}
                        <IconButton
                            sx={{
                                color: "#8975F2",
                            }}
                        >
                            <EmailIcon fontSize="medium" />
                        </IconButton>
                    </Stack>
                    <Typography
                        variant='body1'
                        sx={{
                            color: 'text.secondary',
                            fontFamily: 'Raleway',
                            fontSize: '20px',
                            mb: 2
                        }}>Have something to say? Drop me a message!</Typography>
                    <PrimaryButton
                        variant="contained"
                        sx={{
                            border: '1px solid #8975F2',
                            bgcolor: '#8975F2',
                            color: '#fff',
                            borderRadius: '8px',
                            px: 4,
                            py: 1.5,
                            width: "auto"
                        }}
                        onClick={() => setOpen(true)}
                    >
                        Let's Talk
                    </PrimaryButton>
                </Box>
            </Box>
            <Dialog open={open} onClose={() => setOpen(false)}>
                <Box
                    component="form"
                    sx={{
                        width: '450px',
                        bgcolor: "#fff",
                        p: 4,
                        display: "flex",
                        flexDirection: "column",
                        gap: 3,
                        position: 'relative'
                    }}
                    onSubmit={onHandleContactFormSubmit}
                >
                    <Typography
                        variant="h5"
                        sx={{
                            fontFamily: "Poppins",
                            fontWeight: 600,
                            color: "#8975F2",
                            textAlign: "center",
                            mb: 2,
                        }}
                    >
                        Get in Touch 👋
                    </Typography>

                    {/* Name */}
                    <TextField
                        label="Full Name"
                        type="text"
                        name='fullName'
                        fullWidth
                        variant="outlined"
                        required
                        value={userInfo.fullName}
                        onChange={(e) => setUserInfo({ ...userInfo, [e.target.name]: e.target.value })}
                    />

                    {/* Email */}
                    <TextField
                        label="Email"
                        type="email"
                        name='email'
                        fullWidth
                        variant="outlined"
                        required
                        value={userInfo.email}
                        onChange={(e) => setUserInfo({ ...userInfo, [e.target.name]: e.target.value })}
                    />

                    {/* Contact Number */}
                    <TextField
                        label="Contact Number"
                        type="tel"
                        name='contactNumber'
                        fullWidth
                        variant="outlined"
                        required
                        value={userInfo.contactNumber}
                        onChange={(e) => setUserInfo({ ...userInfo, [e.target.name]: e.target.value })}
                    />

                    {/* Description */}
                    <TextField
                        label="Message / Description"
                        multiline
                        name='description'
                        rows={2}
                        fullWidth
                        variant="outlined"
                        required
                        value={userInfo.description}
                        onChange={(e) => setUserInfo({ ...userInfo, [e.target.name]: e.target.value })}
                    />
                    {/* Submit Button */}
                    <Stack direction="row" justifyContent="center">
                        <PrimaryButton
                            type="submit"
                            variant="contained"
                            sx={{
                                border: '1px solid #8975F2',
                                bgcolor: '#8975F2',
                                color: '#fff',
                                borderRadius: '8px',
                                px: 4,
                                py: 1.5,
                                width: "auto"
                            }}
                        >
                            Submit
                        </PrimaryButton>
                    </Stack>
                    <IconButton 
                    onClick={()=>setOpen(false)}
                    sx={{
                        position: 'absolute',
                        top: 0,
                        right: 0
                    }}>
                        <CancelIcon />
                    </IconButton>
                </Box>
            </Dialog>
        </SectionLayout>
    )
}

export default Contact