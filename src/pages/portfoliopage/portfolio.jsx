import Bulid from "../../component/portfoliocomponent/bulid";
import Card from "../../component/portfoliocomponent/card";
import Cardbulid from "../../component/portfoliocomponent/cardend";
import Featured from "../../component/portfoliocomponent/featured";
import Work from "../../component/portfoliocomponent/wework";

function Portfolio() {
  return (
    <>
      {/* Static Sections */}
      <Bulid />
      <Card />
      <Featured />
      <Work />
      <Cardbulid />

    </>
  );
}

export default Portfolio;
