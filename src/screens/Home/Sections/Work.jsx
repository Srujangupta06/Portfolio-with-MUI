import { Box } from "@mui/material";
import SectionLayout from "../../../components/SectionLayout";
import SectionTitle from "../../../components/SectionTitle";

const Work = () => {
  return (
    <SectionLayout
      sx={{
        py: 4,
      }}
      id={"work"}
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
          Work Experience
        </SectionTitle>
      </Box>
    </SectionLayout>
  );
};

export default Work;
