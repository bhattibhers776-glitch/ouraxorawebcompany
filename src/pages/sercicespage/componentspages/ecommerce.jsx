import Formsection from "../../../component/servicescomponents/ecommercecomponent/form";
import Hero from "../../../component/servicescomponents/ecommercecomponent/hero";
import Tailored from "../../../component/servicescomponents/ecommercecomponent/tailored";
import Transformation from "../../../component/servicescomponents/ecommercecomponent/transformation";
import Wework from "../../../component/servicescomponents/ecommercecomponent/wework";
function Ecommerce() {
  return (
    <>
      {/* Static Sections */}
      
      <Hero/>
      <Tailored/>
      <Wework/>
      <Formsection/>
      <Transformation/>

    </>
  );
}

export default Ecommerce;