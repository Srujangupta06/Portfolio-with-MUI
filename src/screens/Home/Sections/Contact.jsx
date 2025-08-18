import React, { useState } from "react";
import SectionLayout from "../../../components/SectionLayout";
import SectionTitle from "../../../components/SectionTitle";
import {
  Box,
  Dialog,
  Grid,
  IconButton,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { CONTACT_SECTION_IMG_URL } from "../../../utils/constants";
import PrimaryButton from "../../../components/Button/PrimaryButton";
import InstagramIcon from "@mui/icons-material/Instagram";
import XIcon from "@mui/icons-material/X";
import EmailIcon from "@mui/icons-material/Email";
import CancelIcon from "@mui/icons-material/Cancel";

const Contact = () => {
  const [open, setOpen] = useState(false);
  const [userInfo, setUserInfo] = useState({
    fullName: "",
    email: "",
    contactNumber: "",
    description: "",
  });

  const onHandleContactFormSubmit = (e) => {
    e.preventDefault();
    console.log(userInfo);
  };

  return (
    <SectionLayout
      sx={{
        py: { xs: 6, md: 8 },
        minHeight: "90vh",
      }}
      id={"contact"}
    >
      <SectionTitle
        sx={{
          color: "#8975F2",
          textAlign: "center",
          mb: { xs: 4, md: 6 },
        }}
      >
        Contact
      </SectionTitle>

      {/* Responsive Layout */}
      <Grid
        container
        spacing={6}
        alignItems="center"
        justifyContent="space-between"
      >
        {/* LEFT SECTION */}
        <Grid item xs={12} md={6}>
          <Box
            component={"img"}
            alt="contact"
            src={CONTACT_SECTION_IMG_URL}
            sx={{
              width: "100%",
              maxHeight: { xs: "250px", sm: "320px", md: "450px" },
              objectFit: "cover",
              borderRadius: 2,
              boxShadow: "0 8px 24px rgba(0,0,0,0.1)",
              display: "block",
              mx: { xs: "auto", md: 0 },
            }}
            loading="lazy"
          />
        </Grid>

        {/* RIGHT SECTION */}
        <Grid item xs={12} md={6}>
          <Typography
            variant="body1"
            color="text.secondary"
            sx={{
              fontFamily: "Poppins",
              fontSize: { xs: "16px", sm: "18px", md: "20px" },
              lineHeight: 1.7,
              textAlign: { xs: "center", md: "left" },
            }}
          >
            Currently{" "}
            <span style={{ color: "#8975F2", fontWeight: 600 }}>available</span>{" "}
            for exciting{" "}
            <span style={{ color: "#8975F2", fontWeight: 600 }}>projects</span>{" "}
            — let’s create something amazing together!{" "}
            <span style={{ fontWeight: 600, color: "#000" }}>
              Contact me anytime
            </span>
          </Typography>

          {/* Social Icons */}
          <Stack
            direction="row"
            spacing={2}
            my={3}
            justifyContent={{ xs: "center", md: "flex-start" }}
          >
            <IconButton sx={{ color: "#8975F2" }}>
              <InstagramIcon fontSize="medium" />
            </IconButton>
            <IconButton sx={{ color: "#8975F2" }}>
              <XIcon fontSize="medium" />
            </IconButton>
            <IconButton sx={{ color: "#8975F2" }}>
              <EmailIcon fontSize="medium" />
            </IconButton>
          </Stack>

          <Typography
            variant="body1"
            sx={{
              color: "text.secondary",
              fontFamily: "Raleway",
              fontSize: { xs: "16px", sm: "18px", md: "20px" },
              mb: 2,
              textAlign: { xs: "center", md: "left" },
            }}
          >
            Have something to say? Drop me a message!
          </Typography>

          {/* CTA Button */}
          <Stack justifyContent={{ xs: "center", md: "flex-start" }}>
            <PrimaryButton
              variant="contained"
              sx={{
                border: "1px solid #8975F2",
                bgcolor: "#8975F2",
                color: "#fff",
                borderRadius: "8px",
                px: 4,
                py: 1.5,
              }}
              onClick={() => setOpen(true)}
            >
              Let's Talk
            </PrimaryButton>
          </Stack>
        </Grid>
      </Grid>

      {/* Contact Dialog */}
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        fullWidth
        maxWidth="sm"
        PaperProps={{
          sx: {
            width: { xs: "95vw", sm: "450px" }, // responsive width
            borderRadius: 2,
            p: { xs: 3, sm: 4 },
          },
        }}
      >
        <Box
          component="form"
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 3,
            position: "relative",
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
              fontSize: { xs: "20px", sm: "24px" },
            }}
          >
            Get in Touch 👋
          </Typography>

          {/* Inputs */}
          <TextField
            label="Full Name"
            type="text"
            name="fullName"
            fullWidth
            required
            value={userInfo.fullName}
            onChange={(e) =>
              setUserInfo({ ...userInfo, [e.target.name]: e.target.value })
            }
          />
          <TextField
            label="Email"
            type="email"
            name="email"
            fullWidth
            required
            value={userInfo.email}
            onChange={(e) =>
              setUserInfo({ ...userInfo, [e.target.name]: e.target.value })
            }
          />
          <TextField
            label="Contact Number"
            type="tel"
            name="contactNumber"
            fullWidth
            required
            value={userInfo.contactNumber}
            onChange={(e) =>
              setUserInfo({ ...userInfo, [e.target.name]: e.target.value })
            }
          />
          <TextField
            label="Message / Description"
            multiline
            name="description"
            rows={3}
            fullWidth
            required
            value={userInfo.description}
            onChange={(e) =>
              setUserInfo({ ...userInfo, [e.target.name]: e.target.value })
            }
          />

          {/* Submit Button */}
          <Stack direction="row" justifyContent="center">
            <PrimaryButton
              type="submit"
              variant="contained"
              sx={{
                border: "1px solid #8975F2",
                bgcolor: "#8975F2",
                color: "#fff",
                borderRadius: "8px",
                px: 4,
                py: 1.5,
              }}
            >
              Submit
            </PrimaryButton>
          </Stack>

          {/* Close Button */}
          <IconButton
            onClick={() => setOpen(false)}
            sx={{
              position: "absolute",
              top: -20,
              right: -20,
            }}
          >
            <CancelIcon />
          </IconButton>
        </Box>
      </Dialog>
    </SectionLayout>
  );
};

export default Contact;
