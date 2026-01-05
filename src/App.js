import './index.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/homepage/home';
import Footer from './component/footer';
import Navbar from './component/navbar';
import Contact from './pages/contactpage/contact';
import About from './pages/aboutupage/about';
import Articles from './pages/articalepage/articale';
import Portfolio from './pages/portfoliopage/portfolio';
import Services from './pages/sercicespage/servicepage/service';
import Ecommerce from './pages/sercicespage/componentspages/ecommerce';
import Custom from './pages/sercicespage/componentspages/customesoft';
import Webdevelop from './pages/sercicespage/componentspages/webdevelop';
import Design from './pages/sercicespage/componentspages/uldesigb';
function App() {
  return (
    <Router>
      <Navbar /> 

      <Routes>
        <Route path="/home" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/services/ecommerce" element={<Ecommerce />} />
        <Route path="/services/custom" element={<Custom />} />
        <Route path="/services/webdevelop" element={<Webdevelop />} />
        <Route path="/services/design" element={<Design />} />

        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<About />} />
        <Route path="/article" element={<Articles />} />
        <Route path="/portfolio" element={<Portfolio />} />
      </Routes>

      <Footer /> 
    </Router>
  );
}

export default App;
