import React from "react";
import SectionLayout from "../../../components/SectionLayout";
import { Box, Grid, Stack, Typography } from "@mui/material";
import SectionTitle from "../../../components/SectionTitle";
import { HERO_SECTION_IMAGE_URL, skillsList } from "../../../utils/constants";

const About = () => {
  return (
    <SectionLayout
      sx={{
        py: 4,
      }}
      id={"about"}
    >
      <Box
        sx={{
          minHeight: "80vh",
        }}
      >
        <SectionTitle
          sx={{
            color: "#8975F2",
            textAlign: "center",
          }}
        >
          About
        </SectionTitle>
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            alignItems: { xs: "center", md: "flex-start" },
            justifyContent: "space-between",
            gap: 8,
            mt: 8,
          }}
        >
          {/* LEFT SECTION */}
          <Box
            component="img"
            alt="hero image"
            src={HERO_SECTION_IMAGE_URL}
            sx={{
              height: { sm: "280px", md: "350px", lg: "380px" },
              maxWidth: "80%",
              borderRadius: "inherit",
              objectFit: "cover",
              boxShadow: "0 8px 24px rgba(0,0,0,0.1)",
            }}
            loading="lazy"
          />
          {/* RIGHT SECTION */}
          <Box>
            <Typography
              variant="body1"
              sx={{
                fontSize: "20px",
                lineHeight: 1.6,
                fontFamily: "Poppins",
                color: "text.secondary",
              }}
            >
              Visual designer blending creativity with detail. Skilled in{" "}
              <Box component="span" sx={{ color: "#8975F2", fontWeight: 600 }}>
                CorelDRAW
              </Box>
              ,{" "}
              <Box component="span" sx={{ color: "#8975F2", fontWeight: 600 }}>
                Photoshop
              </Box>
              ,{" "}
              <Box component="span" sx={{ color: "#8975F2", fontWeight: 600 }}>
                Illustrator
              </Box>
              , and{" "}
              <Box component="span" sx={{ color: "#8975F2", fontWeight: 600 }}>
                Canva
              </Box>{" "}
              — crafting clean, impactful, and modern design experiences.
            </Typography>
            {/* Skills Images */}
            <Stack
              width={"100%"}
              mt={8}
              direction={"row"}
              gap={8}
              flexWrap={"wrap"}
              sx={{
                alignItems: { xs: "center", md: "flex-start" },
                justifyContent: { xs: "center", md: "flex-start" },
              }}
            >
              {skillsList.map((eachSkill) => (
                <Stack spacing={2} alignItems={"center"}>
                  <Box
                    key={eachSkill.id}
                    component={"img"}
                    src={eachSkill.icon}
                    sx={{
                      width: "70px",
                      height: "70px",
                    }}
                  />
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    component={"p"}
                  >
                    {eachSkill.name}
                  </Typography>
                </Stack>
              ))}
            </Stack>
          </Box>
        </Box>
      </Box>
    </SectionLayout>
  );
};

export default About;
