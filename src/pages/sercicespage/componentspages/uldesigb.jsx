import Clientsay from "../../../component/servicescomponents/customecomponents/clientsay";
import Conversion from "../../../component/servicescomponents/designcomponents/conversion";
import Diamondsec from "../../../component/servicescomponents/designcomponents/diamond";
import Herodesign from "../../../component/servicescomponents/designcomponents/herodesign";
import Pretty from "../../../component/servicescomponents/designcomponents/pretty";
import Productsec from "../../../component/servicescomponents/designcomponents/product";
import Transformation from "../../../component/servicescomponents/designcomponents/transformation";
import Formsection from "../../../component/servicescomponents/ecommercecomponent/form";

function Design() {
  return (
    <>
      {/* Static Sections */}
      
      <Herodesign/>
      <Conversion/>
      <Pretty/>
      <Diamondsec/>
      <Transformation/>
      <Clientsay/>
      <Productsec/>
      <Formsection/>


    </>
  );
}

export default Design;