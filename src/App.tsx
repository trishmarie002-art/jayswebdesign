import { HelmetProvider, Helmet } from "react-helmet-async";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import WhyChooseUs from "./components/WhyChooseUs";
import Reviews from "./components/Reviews";
import Portfolio from "./components/Portfolio";
import FAQ from "./components/FAQ";
import Industries from "./components/Industries";
import Resources from "./components/Resources";
import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";
import PriceEstimator from "./components/PriceEstimator";
import MobileContactBar from "./components/MobileContactBar";

// Pages
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import Admin from "./pages/Admin";
import StateArea from "./pages/StateArea";
import TexasCityPage, { TexasCitiesPage } from "./pages/TexasCityPage";
import { texasCities } from "./data/texasCities";
import { useParams } from "react-router-dom";
function LocationPage(){const {slug}=useParams<{slug:string}>();return texasCities.some(c=>c.slug===slug)?<TexasCityPage/>:<StateArea/>;}
import ServiceAreas from "./pages/ServiceAreas";
import ReferralRewards from "./pages/ReferralRewards";
import PortfolioPage from "./pages/PortfolioPage";
import { AboutPage, FAQPage, ContactPage } from "./pages/InfoPages";
import IndustriesPage from "./pages/IndustriesPage";
import IndustryPage from "./pages/IndustryPage";
import ServicePage from "./pages/ServicePage";
import WebsiteAudit from "./pages/WebsiteAudit";
import NationwideWebDesign from "./pages/NationwideWebDesign";
import { nationwideWebDesign } from "./data/nationwideWebDesign";

function PublicSiteChrome({ position }: { position: "header" | "footer" }) {
  const { pathname } = useLocation();
  if (pathname.replace(/\/+$/, "").toLowerCase() === "/admin") return null;
  return position === "header" ? <Header /> : <><Footer /><MobileContactBar /></>;
}

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const element = document.getElementById(hash.slice(1));
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return null;
}

function HomePage() {
  return (
    <>
      <Helmet><link rel="canonical" href="https://jayswebdesignservices.com/" /></Helmet>
      <Hero />
      <About />
      <Services />

      <PriceEstimator />

      <WhyChooseUs />
      <Reviews />
      <Portfolio />
      <Industries />
      <Resources />

      <FAQ />
      <ContactForm />
    </>
  );
}

export default function App() {
  return (
    <HelmetProvider>
      <Router>
        <ScrollToTop />
        <div className="min-h-screen bg-white font-sans selection:bg-blue-600 selection:text-white overflow-x-hidden">
          <Helmet>
            <title>Cheap &amp; Affordable Web Design in TX | 5 Page Websites $150</title>
            <meta name="description" content="Cheap &amp; affordable web design for Texas small businesses. Get a professional 5-page website for $150 + $25/mo hosting. Free quote. Call 830-290-5856." />
            <meta name="keywords" content="Professional Web Design, Custom Website Development, Nationwide Web Design Services, Responsive Web Design USA, Small Business Website Design, Corporate Web Development, E-commerce Website Design, WordPress Developers, Shopify Experts, Landing Page Design, UI/UX Design Services, Affordable Web Design, High Converting Websites, SEO Friendly Web Design, Website Maintenance Services, Web Design for Startups, Digital Marketing Agency, Online Presence Management, Modern Web Design, Creative Web Agency, Business Branding Services, Professional Logo Design, Ad Flyer Design, Website Repair Services, Custom Mobile Apps, Enterprise Web Solutions, Local SEO Services, Google Maps Marketing, Web Hosting Solutions, Digital Growth Strategy, Custom Portfolios, Real Estate Web Design, Law Firm Website Design, Medical Web Design, Construction Website Design, Restaurant Website Design, Non-Profit Web Design, Educational Web Design, Travel Website Design, E-commerce Strategy, Web Design Consultation, Freelance Web Designer, Senior Web Developer, Full Stack Development, Front End Design, Backend Web Development, Website Performance Optimization, Conversion Rate Optimization, Digital Transformation, Jay's Web Design Services" />
            <meta property="og:title" content="Cheap &amp; Affordable Web Design in TX | 5 Page Websites $150" />
            <meta property="og:description" content="Cheap &amp; affordable web design for Texas small businesses. Get a professional 5-page website for $150 + $25/mo hosting. Free quote. Call 830-290-5856." />
            <meta property="og:image" content="https://pub-a35884625cfe400d9088764a7f0e49e0.r2.dev/Jay%27s%20Web%20Design%20Services/logo-removebg-preview.png" />
            <meta property="og:type" content="website" />
            <meta property="og:url" content="https://jayswebdesignservices.com" />
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content="Cheap &amp; Affordable Web Design in TX | 5 Page Websites $150" />
            <meta name="twitter:description" content="Cheap &amp; affordable web design for Texas small businesses. Get a professional 5-page website for $150 + $25/mo hosting. Free quote. Call 830-290-5856." />
            <meta name="twitter:image" content="https://pub-a35884625cfe400d9088764a7f0e49e0.r2.dev/Jay%27s%20Web%20Design%20Services/logo-removebg-preview.png" />
            <meta name="google-site-verification" content="google3d9d936012e1e974" />

            <script type="application/ld+json">
              {`
                {
                  "@context": "https://schema.org",
                  "@type": "ProfessionalService",
                  "name": "Jay's Web Design Services",
                  "image": "https://pub-a35884625cfe400d9088764a7f0e49e0.r2.dev/Jay%27s%20Web%20Design%20Services/logo-removebg-preview.png",
                  "@id": "https://jayswebdesignservices.com",
                  "url": "https://jayswebdesignservices.com/",
                  "telephone": "+18302905856",
                  "description": "Affordable web design in TX for small businesses, including responsive websites, SEO-friendly development, maintenance, repairs, logos, and digital marketing materials.",
                  "areaServed": {
                    "@type": "State",
                    "name": "Texas"
                  },
                  "priceRange": "$$",
                  "knowsAbout": [
                    "Affordable web design in TX",
                    "Texas small business web design",
                    "Responsive website development",
                    "Search engine optimization",
                    "Website maintenance"
                  ],
                  "openingHoursSpecification": {
                    "@type": "OpeningHoursSpecification",
                    "dayOfWeek": [
                      "Monday",
                      "Tuesday",
                      "Wednesday",
                      "Thursday",
                      "Friday",
                      "Saturday",
                      "Sunday"
                    ],
                    "opens": "00:00",
                    "closes": "23:59"
                  },
                  "sameAs": [
                    "https://www.facebook.com/Jayswebdesign"
                  ]
                }
              `}
            </script>
          </Helmet>

          <PublicSiteChrome position="header" />
          <main>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path={"/"+nationwideWebDesign.slug} element={<NationwideWebDesign />} />
              <Route path="/portfolio" element={<PortfolioPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/services" element={<ServicePage />} />
              <Route path="/services/:service" element={<ServicePage />} />
              <Route path="/website-audit" element={<WebsiteAudit />} />
              <Route path="/industries" element={<IndustriesPage />} />
              <Route path="/industries/:industry" element={<IndustryPage />} />
              <Route path="/faq" element={<FAQPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/blog/:id" element={<BlogPost />} />
              <Route path="/service-areas" element={<ServiceAreas />} />
              <Route path="/referral-rewards" element={<ReferralRewards />} />
              <Route path="/admin" element={<Admin />} />
              <Route path="/texas-cities" element={<TexasCitiesPage />} />
              <Route path="/:slug" element={<LocationPage />} />
            </Routes>
          </main>
          <PublicSiteChrome position="footer" />
        </div>
      </Router>
    </HelmetProvider>
  );
}
