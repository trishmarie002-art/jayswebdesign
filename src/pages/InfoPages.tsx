import { useEffect, type ReactNode } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import About from "../components/About";
import Industries from "../components/Industries";
import FAQ from "../components/FAQ";
import ContactForm from "../components/ContactForm";
import WhyChooseUs from "../components/WhyChooseUs";
import Reviews from "../components/Reviews";

function InfoPage({path, title, heading, description, children}: {path: string; title: string; heading: string; description: string; children: ReactNode}) {
  const canonical = "https://jayswebdesignservices.com/" + path;
  const pageTitle = title.includes("Jay's Web Design Services") ? title : title + " | Jay's Web Design Services";
  useEffect(() => { document.title = pageTitle; }, [pageTitle]);
  return <>
    <Helmet><title>{pageTitle}</title><meta name="description" content={description}/><link rel="canonical" href={canonical}/><meta property="og:title" content={pageTitle}/><meta property="og:description" content={description}/><meta property="og:url" content={canonical}/><meta name="twitter:title" content={pageTitle}/><meta name="twitter:description" content={description}/></Helmet>
    <section className="bg-black text-white pt-36 pb-16 md:pt-44 md:pb-20 text-center"><div className="container mx-auto px-4 md:px-6 max-w-4xl"><nav aria-label="Breadcrumb" className="text-sm text-gray-400 mb-6"><Link to="/" className="hover:text-blue-400">Home</Link><span> / {path === "faq" ? "FAQ" : path.charAt(0).toUpperCase()+path.slice(1)}</span></nav><h1 className="text-4xl md:text-6xl font-extrabold font-display tracking-tight">{heading}</h1><p className="text-gray-300 text-lg max-w-2xl mx-auto mt-6">{description}</p></div></section>
    {children}
    {path !== "contact" && <section className="bg-blue-600 text-white py-14 text-center"><div className="container mx-auto px-4"><h2 className="text-3xl font-bold">Ready to discuss your website?</h2><Link to="/contact" className="inline-block bg-white text-blue-700 rounded-xl px-8 py-4 font-bold mt-6">Request a Free Quote</Link></div></section>}
  </>;
}
export function AboutPage() { return <InfoPage path="about" title="About Jay's Web Design Services" heading="Meet your web design partner" description="Based in Texas, working with businesses nationwide. Learn how we approach professional website design and ongoing support."><About/><WhyChooseUs/><Reviews/></InfoPage>; }
export function IndustriesPage() { return <InfoPage path="industries" title="Web Design for Small Businesses & Industries" heading="Websites built for your industry" description="Explore website design solutions tailored to contractors, local service businesses and other industries."><Industries/></InfoPage>; }
export function FAQPage() { return <InfoPage path="faq" title="Web Design Frequently Asked Questions" heading="Frequently Asked Questions" description="Find answers to common questions about website design, pricing, hosting, and working with Jay's Web Design Services."><FAQ/></InfoPage>; }
export function ContactPage() { return <InfoPage path="contact" title="Contact Jay's Web Design Services" heading="Let's talk about your website" description="Contact Jay's Web Design Services to discuss your business website, request a quote, or ask about your existing site."><ContactForm/></InfoPage>; }
