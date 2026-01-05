import HeroSection from '../../component/homecomponent/herosection';
import Software from '../../component/homecomponent/softwer';
import Team from '../../component/homecomponent/team';
import Card from '../../component/homecomponent/card';
import Digitalsection from '../../component/homecomponent/digitalsection';
import Bulidsection from '../../component/homecomponent/bulid';
import Featurepj from '../../component/homecomponent/featurepj';
import Clientsection from '../../component/homecomponent/clientsection';
import Clientcard from '../../component/homecomponent/clientcard';
import FAQ from '../../component/homecomponent/faq';
import Clientsay from '../../component/servicescomponents/customecomponents/clientsay';
function Home() {
  return (
    <>
      {/* Static Sections */}
      <HeroSection/>
      <Team/>
      <Software/>
      <Card/>
      <Digitalsection/>
      <Bulidsection/>
       <Featurepj/>
       {/* <Clientsection/> */}
       <Clientsay/>
        <FAQ/>

    </>
  );
}

export default Home;
