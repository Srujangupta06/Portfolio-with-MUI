import { Divider } from "@mui/material";
import About from "./Sections/About";
import Hero from "./Sections/Hero";
import Contact from "./Sections/Contact";
import Work from "./Sections/Work";

const Home = () => {
  return (
    <>
      <Hero />
      <Divider />
      <About />
      <Divider />
      {/* Work Experience */}
      <Work />
      {/* Contact */}
      <Contact />
      <Divider />
    </>
  );
};

export default Home;
