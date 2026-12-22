import { Helmet } from "react-helmet-async";
import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowRight, CheckCircle2, Phone } from "lucide-react";
import { industryPages } from "../data/industryPages";
import { industryDescription } from "../data/promoTitles";
import ContactForm from "../components/ContactForm";
const base = "https://jayswebdesignservices.com";
const examples: Record<string,string> = {
  "plumbers":"Plumb Daddy Plumbing",
  "house-cleaning-companies":"Pure View Cleaning Solutions",
  "commercial-cleaning-companies":"Pure View Cleaning Solutions",
  "tire-shops":"Rush Wheels & Tires",
  "handyman-services":"Lio's Handyman Services",
  "gyms":"Reycom Combat Gym"
};
export default function IndustryPage(){
  const { industry } = useParams<{industry:string}>();
  const item = industryPages.find(x=>x.slug===industry);
  if(!item) return <Navigate to="/industries" replace/>;
  const title = "Website Design for " + item.name + " | Jay's Web Design Services";
  const description = industryDescription(item.name);
  const canonical = base + "/industries/" + item.slug;
  const related = industryPages.filter(x=>x.group===item.group&&x.slug!==item.slug).slice(0,8);
  const questions = [
    ["What should a website for " + item.name.toLowerCase() + " include?", "Explain " + item.services.toLowerCase() + ", show genuine examples of work when appropriate, and make the next step clear. Useful content and inquiry fields can cover " + item.details.toLowerCase() + "."],
    ["How much does a website cost?", "Our regular estimator lists one-page websites from $150, three-page websites from $250 and five-page websites from $440 without SEO. Basic SEO options, hosting, maintenance and custom integrations can change the final quote."],
    ["Can you help customers find my business online?", "We can structure pages around your real services and coverage areas, write descriptive headings and metadata, and make contact information accessible. Rankings and lead volume are not guaranteed."],
    ["Can you update an existing website?", "Yes. We can review the existing website and recommend changes to service information, mobile navigation and inquiry options. Custom functionality is scoped before quoting."]
  ];
  return <div className="bg-white">
    <Helmet><title>{title}</title><meta name="description" content={description}/><link rel="canonical" href={canonical}/><meta property="og:title" content={title}/><meta property="og:description" content={description}/><meta property="og:url" content={canonical}/><meta name="twitter:title" content={title}/><meta name="twitter:description" content={description}/><script type="application/ld+json">{JSON.stringify({"@context":"https://schema.org","@type":"Service",name:"Website design for "+item.name,serviceType:"Website design",description,url:canonical,areaServed:{"@type":"Country",name:"United States"},provider:{"@type":"Organization",name:"Jay's Web Design Services",url:base,telephone:"+18302905856"}})}</script><script type="application/ld+json">{JSON.stringify({"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:[{"@type":"ListItem",position:1,name:"Home",item:base+"/"},{"@type":"ListItem",position:2,name:"Industries",item:base+"/industries"},{"@type":"ListItem",position:3,name:item.name,item:canonical}]})}</script></Helmet>
    <section className="bg-black text-white pt-60 md:pt-56 pb-20 px-5"><div className="max-w-5xl mx-auto"><nav aria-label="Breadcrumb" className="text-gray-400 text-sm mb-6"><Link to="/">Home</Link> / <Link to="/industries">Industries</Link> / {item.name}</nav><span className="text-blue-400 uppercase font-bold tracking-widest text-sm">{item.group}</span><h1 className="text-4xl md:text-6xl font-extrabold font-display mt-4">Website Design for <span className="text-blue-400">{item.name}</span></h1><p className="text-gray-300 text-lg mt-6 max-w-3xl">Show customers what you offer and make it easy to hire you. We build affordable, mobile-friendly websites that explain {item.services.toLowerCase()} and help visitors take the next step.</p><div className="flex flex-wrap gap-4 mt-8"><Link to="#contact" className="btn-primary px-7 py-4 rounded-xl font-bold inline-flex gap-2 items-center">Get My Free Quote <ArrowRight size={18}/></Link><a href="tel:8302905856" className="border border-white/40 px-7 py-4 rounded-xl font-bold inline-flex gap-2 items-center"><Phone size={18}/>830-290-5856</a><a href="sms:8302905856" className="border border-white/40 px-7 py-4 rounded-xl font-bold">Text Us</a></div></div></section>
    <ContactForm key={item.slug} serviceArea={"Industry: "+item.name}/>
    <section className="py-20 px-5 max-w-6xl mx-auto"><h2 className="text-3xl md:text-4xl font-bold">What your website needs</h2><p className="mt-5 text-gray-600 text-lg">Customers comparing {item.name.toLowerCase()} need practical details before contacting a business. Build your website around the questions you actually receive.</p><div className="grid md:grid-cols-3 gap-5 mt-8">{[["Explain your services",item.services],["Help customers prepare",item.details],["Make contact simple","Mobile call and text buttons, clear hours and a quote or appointment request tailored to your workflow."]].map(([heading,body])=><article key={heading} className="border border-gray-200 rounded-2xl p-6"><CheckCircle2 className="text-blue-600 mb-4"/><h3 className="font-bold text-xl">{heading}</h3><p className="text-gray-600 mt-3">{body}.</p></article>)}</div><h2 className="text-3xl font-bold mt-14">Affordable website packages</h2><p className="mt-4 text-gray-600">Regular starting prices: one page $150, three pages $250, five pages $440 without SEO. Ask about SEO, hosting and custom features before choosing your package.</p><Link to="/#estimate" className="text-blue-700 font-bold inline-block mt-4">Use our instant price estimator</Link><h2 className="text-3xl font-bold mt-14">See our work</h2><p className="mt-4 text-gray-600">{examples[item.slug] ? "Explore our project for "+examples[item.slug]+" in our portfolio." : "Explore examples of our work across service businesses in our portfolio. We can discuss how to adapt the design to your industry."}</p><Link to="/portfolio" className="text-blue-700 font-bold inline-block mt-4">View website portfolio</Link></section>
    <section className="bg-gray-50 py-16 px-5"><div className="max-w-4xl mx-auto"><h2 className="text-3xl font-bold mb-8">Frequently asked questions</h2>{questions.map(([q,answer])=><details key={q} className="bg-white border border-gray-200 rounded-xl p-5 mb-4"><summary className="font-bold cursor-pointer">{q}</summary><p className="text-gray-600 mt-3">{answer}</p></details>)}<Link to="#contact" className="btn-primary inline-block rounded-xl px-7 py-4 font-bold mt-5">Request a Free Quote</Link></div></section>
    <section className="py-16 px-5 max-w-6xl mx-auto"><h2 className="text-2xl font-bold mb-6">Related industries</h2><div className="flex flex-wrap gap-3">{related.map(x=><Link key={x.slug} to={"/industries/"+x.slug} className="bg-gray-100 text-blue-700 rounded-lg px-4 py-3 font-medium">{x.name}</Link>)}</div><Link to="/industries" className="text-blue-700 font-bold inline-block mt-6">Browse all 100 industries</Link><Link to="/service-areas" className="text-blue-700 font-bold inline-block ml-5 mt-6">Explore service areas</Link></section>
  </div>;
}
