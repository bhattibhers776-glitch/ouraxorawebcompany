import Corented from "../../component/contactcomponent/corented";
import Projects from "../../component/contactcomponent/projects";
import Trusted from "../../component/contactcomponent/trusted";

function Contact() {
  return (
    <>
      {/* Static Sections */}
      <Projects />
      <Trusted />
      <Corented />

    </>
  );
}

export default Contact;
