import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import ConcreteFoundations from './pages/services/ConcreteFoundations';
import SidewalksCurbs from './pages/services/SidewalksCurbs';
import DrivewaysAsphalt from './pages/services/DrivewaysAsphalt';
import PatiosOutdoor from './pages/services/PatiosOutdoor';
import HomeRenovations from './pages/services/HomeRenovations';
import ExcavationLand from './pages/services/ExcavationLand';
import BlockBrickMasonry from './pages/services/BlockBrickMasonry';
import PropertyMaintenance from './pages/services/PropertyMaintenance';
import Projects from './pages/Projects';
import ProjectDetail from './pages/ProjectDetail';
import ServiceAreas from './pages/ServiceAreas';
import ServiceAreaDetail from './pages/ServiceAreaDetail';
import Reviews from './pages/Reviews';
import FAQ from './pages/FAQ';
import Contact from './pages/Contact';
import ThankYou from './pages/ThankYou';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout><Home /></Layout>} />
        <Route 
          path="/about" 
          element={
            <Layout 
              title="About Us - Vieira Contracting LLC | Experienced Construction Contractor"
              description="Learn about Vieira Contracting LLC, a family-owned construction company serving New Jersey, New York, and Pennsylvania with quality concrete, paving, and renovation services."
              keywords="about Vieira Contracting, construction company history, experienced contractors NJ, NY, PA"
            >
              <About />
            </Layout>
          } 
        />
        <Route 
          path="/services" 
          element={
            <Layout 
              title="Construction Services - Vieira Contracting LLC | NJ, NY, PA"
              description="Comprehensive construction services including concrete foundations, driveways, patios, renovations, and more. Serving New Jersey, New York, and Pennsylvania."
            >
              <Services />
            </Layout>
          } 
        />
        <Route path="/services/concrete-foundations" element={<Layout><ConcreteFoundations /></Layout>} />
        <Route path="/services/sidewalks-curbs" element={<Layout><SidewalksCurbs /></Layout>} />
        <Route path="/services/driveways-asphalt" element={<Layout><DrivewaysAsphalt /></Layout>} />
        <Route path="/services/patios-outdoor-living" element={<Layout><PatiosOutdoor /></Layout>} />
        <Route path="/services/home-renovations-demo" element={<Layout><HomeRenovations /></Layout>} />
        <Route path="/services/excavation-land-development" element={<Layout><ExcavationLand /></Layout>} />
        <Route path="/services/block-brick-masonry" element={<Layout><BlockBrickMasonry /></Layout>} />
        <Route path="/services/property-maintenance" element={<Layout><PropertyMaintenance /></Layout>} />
        <Route 
          path="/projects" 
          element={
            <Layout 
              title="Our Projects - Vieira Contracting LLC Portfolio"
              description="View our recent construction projects including driveways, patios, foundations, and renovations across New Jersey, New York, and Pennsylvania."
            >
              <Projects />
            </Layout>
          } 
        />
        <Route path="/projects/:slug" element={<Layout><ProjectDetail /></Layout>} />
        <Route 
          path="/service-areas" 
          element={
            <Layout 
              title="Service Areas - Vieira Contracting LLC | NJ, NY, PA"
              description="We serve customers throughout New Jersey, New York, and Pennsylvania. Contact us for construction services in your area."
            >
              <ServiceAreas />
            </Layout>
          } 
        />
        <Route path="/service-areas/:city" element={<Layout><ServiceAreaDetail /></Layout>} />
        <Route 
          path="/reviews" 
          element={
            <Layout 
              title="Customer Reviews - Vieira Contracting LLC"
              description="Read reviews from satisfied customers about Vieira Contracting's construction services in New Jersey, New York, and Pennsylvania."
            >
              <Reviews />
            </Layout>
          } 
        />
        <Route 
          path="/faq" 
          element={
            <Layout 
              title="Frequently Asked Questions - Vieira Contracting LLC"
              description="Common questions about construction services, estimates, scheduling, and more from Vieira Contracting LLC."
            >
              <FAQ />
            </Layout>
          } 
        />
        <Route 
          path="/contact" 
          element={
            <Layout 
              title="Contact Us - Get Your Free Estimate | Vieira Contracting LLC"
              description="Contact Vieira Contracting LLC for a free estimate on your construction project. Serving New Jersey, New York, and Pennsylvania."
            >
              <Contact />
            </Layout>
          } 
        />
        <Route 
          path="/thank-you" 
          element={
            <Layout 
              title="Thank You - Vieira Contracting LLC"
              noindex={true}
            >
              <ThankYou />
            </Layout>
          } 
        />
      </Routes>
    </Router>
  );
}

export default App;
