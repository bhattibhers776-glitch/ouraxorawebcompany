import Clientsay from "../../../component/servicescomponents/customecomponents/clientsay";
import Formsection from "../../../component/servicescomponents/ecommercecomponent/form";
import Bulit from "../../../component/servicescomponents/webcomponent/bulitsect";
import Cardweb from "../../../component/servicescomponents/webcomponent/cardweb";
import Heroweb from "../../../component/servicescomponents/webcomponent/heroweb";
import Imgcard from "../../../component/servicescomponents/webcomponent/imgcard";
import Lunch from "../../../component/servicescomponents/webcomponent/lunch";

function Webdevelop() {
  return (
    <>
      {/* Static Sections */}
      <Heroweb/>
      <Bulit/>
      <Lunch/>
      <Cardweb/>
      <Clientsay/>
      <Imgcard/>
      <Formsection/>

    </>
  );
}

export default Webdevelop;