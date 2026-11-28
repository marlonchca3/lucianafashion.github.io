import AboutText from "./AboutText";
import Title from "./Title";
import Images from "./Images";

function About() {
  return (
    <section
      id="about"
      className="relative mx-auto flex w-full flex-col py-12 lg:min-h-screen lg:w-[80vw] lg:flex-row lg:py-0"
    >
      <div className="relative z-10 w-full lg:w-1/2">
        <Title />
        <AboutText />
      </div>
      <Images />
    </section>
  );
}

export default About;
