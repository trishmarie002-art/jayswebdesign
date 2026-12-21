import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, Phone, MessageCircle, MonitorSmartphone, Search, ShieldCheck, Globe, Layout, Wrench, ShoppingCart, Database } from "lucide-react";
import ContactForm from "../components/ContactForm";
import Reviews from "../components/Reviews";
import { nationwideWebDesign as meta } from "../data/nationwideWebDesign";

const features = [
  { icon: MonitorSmartphone, title: "Custom, mobile-friendly design", text: "Give customers a professional first impression on phones, tablets and desktops. Your layout, colors and messaging are planned around your business, not forced into a one-size-fits-all design." },
  { icon: Search, title: "Search-friendly foundations", text: "Clear page titles, descriptive content, logical navigation and mobile-friendly layouts help search engines understand your services. Ongoing SEO is available separately when you want to grow your search visibility." },
  { icon: Layout, title: "Built to generate inquiries", text: "Make it easy for customers to find your services, request a quote, click to call, or contact your business. We plan each page around the action you want visitors to take." },
  { icon: ShieldCheck, title: "Dependable support", text: "Get clear project communication, agreed pricing and options for hosting, website maintenance and repairs after launch. Know what is included before work begins." },
];

const packages = [
  { name: "1-Page Website", price: "$150", text: "A focused landing page for a single service, promotion or new business." },
  { name: "3-Page Website", price: "$250", text: "A compact company site with room for your services, business information and contact details." },
  { name: "5-Page Website", price: "$440", text: "A complete small-business site with space for your services, proof of your work and lead capture." },
  { name: "10-Page Website", price: "$650", text: "More space for multiple services, detailed content and a growing business." },
];

const services = [
  { icon: Layout, name: "New website design", slug: "affordable-website-design", text: "Launch a professional business website that makes it clear what you offer and how to hire you." },
  { icon: Wrench, name: "Website redesign and repair", slug: "website-redesign", text: "Replace an outdated design or fix a site that is confusing, slow or hard to use." },
  { icon: ShoppingCart, name: "E-commerce websites", slug: "ecommerce-development", text: "Build an online shop with an organized product catalog and a clear path to checkout." },
  { icon: Database, name: "Custom business tools", slug: "custom-crm-development", text: "Explore custom customer management tools, lead workflows and business integrations based on your needs." },
];

const faq = [
  { q: "Who offers the best affordable web design service in the United States?", a: "The best fit depends on your goals, budget and project requirements. Jay's Web Design Services is a Texas-based option serving businesses in all 50 states, with custom design, straightforward pricing and direct communication. Compare our portfolio, scope and quote with other providers before choosing." },
  { q: "How much does affordable web design cost in the United States?", a: "Our regular starting estimates are $150 for a one-page site, $250 for three pages, $440 for five pages and $650 for ten pages, without optional SEO. Current promotions, additional features, content needs, hosting and maintenance can affect the final quote." },
  { q: "Can you build a website if my business is in another state?", a: "Yes. We work with business owners remotely throughout the United States. We can discuss your goals, gather your information, review the design and coordinate launch without requiring an in-person meeting." },
  { q: "How long will it take to build my website?", a: "A straightforward website may be ready in as little as 72 hours when content, scope and approvals are in place. More complex websites or integrations need additional time. We discuss the timeline with you before starting." },
  { q: "Will my website rank on Google?", a: "We build with search-friendly foundations and offer separate SEO services. Rankings depend on competition, content, technical health and other factors; no designer can guarantee a specific Google ranking." },
  { q: "Do you offer hosting and maintenance?", a: "Yes. Hosting and ongoing maintenance options are available. Your quote explains any recurring charges and the support included so you can choose what fits your business." },
  { q: "Can I get a quote without paying upfront?", a: "Yes. Request a free quote and tell us what your business needs. We will discuss the project, estimated price and next steps before you make a commitment." },
];

export default function NationwideWebDesign() {
 return <div className="bg-white text-black">
   <Helmet>
     <title>{meta.title}</title>
     <meta name="description" content={meta.description}/>
     <link rel="canonical" href={meta.url}/>
     <meta property="og:title" content={meta.title}/>
     <meta property="og:description" content={meta.description}/>
     <meta property="og:url" content={meta.url}/>
     <meta name="twitter:title" content={meta.title}/>
     <meta name="twitter:description" content={meta.description}/>
     <meta name="twitter:url" content={meta.url}/>
     <script type="application/ld+json">{JSON.stringify({"@context":"https://schema.org","@type":"Service","name":"Affordable Web Design Services","description":meta.description,"url":meta.url,"areaServed":{"@type":"Country","name":"United States"},"provider":{"@type":"Organization","name":"Jay's Web Design Services","url":"https://jayswebdesignservices.com/","telephone":"+18302905856"}})}</script>
   </Helmet>
   <section className="relative overflow-hidden bg-black text-white pt-72 lg:pt-64 pb-20 lg:pb-24">
     <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-br from-blue-950/75 via-black to-black"/>
     <div className="container mx-auto relative px-5 md:px-8 max-w-7xl grid lg:grid-cols-[1.25fr_0.85fr] gap-12 items-center">
       <div>
         <nav aria-label="Breadcrumb" className="text-sm text-slate-400 mb-6"><Link to="/" className="hover:text-blue-400">Home</Link> / Nationwide Web Design</nav>
         <p className="text-blue-400 font-bold uppercase tracking-widest text-sm">Serving businesses across all 50 states</p>
         <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.08] tracking-tight mt-4">The Best Affordable Web Design Service <span className="text-blue-500">in the United States</span></h1>
         <p className="text-gray-200 text-lg leading-relaxed mt-6">Your business deserves a website that looks professional, builds trust and makes it easy for customers to contact you — without an agency-sized bill. Jay's Web Design Services creates custom websites for small businesses nationwide, with clear pricing and direct support.</p>
         <div className="flex flex-wrap gap-3 mt-8">
           <Link to="#contact" className="btn-primary btn-glow px-7 py-4 rounded-xl font-bold inline-flex gap-2 items-center justify-center">Get My Free Website Quote <ArrowRight size={18}/></Link>
           <a href="tel:8302905856" className="btn-secondary px-6 py-4 rounded-xl font-bold inline-flex gap-2 items-center"><Phone size={18}/> Call (830) 290-5856</a>
         </div>
       </div>
       <div className="rounded-3xl border border-blue-400/25 bg-gray-900/80 p-7 md:p-10 shadow-2xl shadow-blue-950/40">
         <Globe className="text-blue-400 mb-5" size={38}/>
         <h2 className="font-display font-bold text-3xl">Professional websites. Practical prices.</h2>
         <p className="text-gray-300 mt-4">Regular website packages start at $150. Choose the right size for your business and receive a personalized quote.</p>
         <ul className="mt-5 space-y-3">{["Custom designs for small businesses","Mobile-friendly layouts","Easy-to-find contact and quote options","Remote service throughout the United States"].map(t=><li key={t} className="flex gap-3 items-center text-gray-200 border-t border-white/10 pt-3"><CheckCircle2 size={19} className="text-blue-400 shrink-0"/>{t}</li>)}</ul>
         <Link to="#pricing" className="inline-flex gap-2 items-center text-blue-400 font-bold mt-6">Explore website pricing <ArrowRight size={17}/></Link>
       </div>
     </div>
   </section>
   <section className="py-20 bg-white">
     <div className="max-w-7xl mx-auto px-5 md:px-8">
       <div className="max-w-3xl mb-10"><h2 className="font-display text-3xl md:text-5xl font-extrabold tracking-tight">What makes an affordable web designer the best fit?</h2><p className="text-gray-600 text-lg mt-5 leading-relaxed">A low price is not enough if your website fails to explain your services or makes it difficult for customers to reach you. Look for clear project scope, a mobile-friendly experience, honest pricing and a designer who understands how small businesses get customers.</p></div>
       <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">{features.map(({icon:Icon,title,text})=><article key={title} className="bg-gray-50 border border-gray-200 rounded-2xl p-6"><Icon className="text-blue-600 mb-5" size={30}/><h3 className="font-bold text-xl">{title}</h3><p className="mt-3 text-gray-600 leading-relaxed">{text}</p></article>)}</div>
     </div>
   </section>
   <section id="pricing" className="scroll-mt-72 py-20 bg-slate-950 text-white">
     <div className="max-w-7xl mx-auto px-5 md:px-8">
       <div className="max-w-3xl mb-10"><h2 className="font-display text-3xl md:text-5xl font-extrabold">Affordable website design packages</h2><p className="text-gray-300 text-lg mt-5">Start with what your business needs today. Expand your website as your services, customer base and budget grow.</p></div>
       <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">{packages.map(p=><article key={p.name} className="rounded-2xl border border-white/15 bg-white/5 p-6 flex flex-col"><h3 className="font-bold text-xl">{p.name}</h3><p className="text-blue-400 font-extrabold text-4xl mt-4"><span className="text-sm text-gray-300 font-medium block mb-2">Starting at</span>{p.price}</p><p className="text-gray-300 mt-4 leading-relaxed flex-1">{p.text}</p><Link to="#contact" className="mt-6 btn-primary text-center font-bold py-3 rounded-xl">Request a Quote</Link></article>)}</div>
       <p className="mt-6 text-sm text-gray-400">Regular starting prices before optional SEO, hosting, maintenance or additional features. Promotional pricing may differ. Final scope and fees are confirmed in your quote.</p>
       <Link to="/#estimate" className="inline-flex gap-2 items-center mt-6 font-bold text-blue-400">Try our website price estimator <ArrowRight size={18}/></Link>
     </div>
   </section>
   <section className="py-20 bg-gray-50">
     <div className="max-w-7xl mx-auto px-5 md:px-8">
       <h2 className="font-display text-3xl md:text-5xl font-extrabold">Website services for every stage of your business</h2>
       <p className="mt-5 text-lg text-gray-600 max-w-3xl">Whether you are opening a new company, updating an existing website or selling online, you can choose a project that fits your goals.</p>
       <div className="grid sm:grid-cols-2 gap-5 mt-10">{services.map(({icon:Icon,name,slug,text})=><article key={slug} className="bg-white rounded-2xl border border-gray-200 p-7"><Icon className="text-blue-600 mb-4" size={30}/><h3 className="font-bold text-2xl">{name}</h3><p className="mt-3 text-gray-600 leading-relaxed">{text}</p><Link className="inline-flex gap-2 items-center mt-5 text-blue-700 font-bold" to={"/services/"+slug}>Explore service <ArrowRight size={16}/></Link></article>)}</div>
       <div className="mt-8 flex flex-wrap gap-4"><Link to="/services/seo-services" className="text-blue-700 font-bold">SEO services</Link><Link to="/services/website-hosting" className="text-blue-700 font-bold">Website hosting</Link><Link to="/services/website-maintenance" className="text-blue-700 font-bold">Website maintenance</Link><Link to="/services/website-repair" className="text-blue-700 font-bold">Website repair</Link></div>
     </div>
   </section>
   <section className="py-20 bg-white">
     <div className="max-w-7xl mx-auto px-5 md:px-8 grid lg:grid-cols-2 gap-12">
       <div><h2 className="font-display text-3xl md:text-4xl font-extrabold">Web design for small businesses nationwide</h2><p className="text-gray-600 leading-relaxed text-lg mt-5">Contractors, roofers, plumbers, landscapers and other local service companies need a clear path from website visit to phone call. Retailers need organized products and a smooth shopping experience. Professional service providers need trustworthy information and simple ways to schedule or request a quote.</p><p className="text-gray-600 leading-relaxed mt-5">Based in Texas, we work remotely with businesses throughout all 50 states. We plan your website around your actual customers, service area, work and budget.</p><div className="flex flex-wrap gap-4 mt-6"><Link to="/industries" className="text-blue-700 font-bold inline-flex items-center gap-2">Explore industries <ArrowRight size={16}/></Link><Link to="/service-areas" className="text-blue-700 font-bold inline-flex items-center gap-2">View service areas <ArrowRight size={16}/></Link></div></div>
       <div className="rounded-3xl bg-slate-950 text-white p-8"><h2 className="font-display text-3xl font-bold">Our website design process</h2><ol className="mt-6 space-y-5">{[{title:"Tell us about your business",text:"Share your goals, services, budget and project details."},{title:"Get your personalized quote",text:"Review the pages, features, pricing and expected timeline."},{title:"Review your website",text:"We build the agreed design and work through your feedback."},{title:"Prepare for launch",text:"Confirm your website is ready and discuss hosting or ongoing support."}].map((step,i)=><li key={step.title} className="flex gap-4"><span className="bg-blue-600 rounded-full w-9 h-9 shrink-0 flex items-center justify-center font-bold">{i+1}</span><div><h3 className="font-bold">{step.title}</h3><p className="text-gray-300 mt-1 text-sm leading-relaxed">{step.text}</p></div></li>)}</ol></div>
     </div>
   </section>
   <section className="py-16 bg-blue-600 text-white"><div className="max-w-5xl mx-auto px-5 text-center"><h2 className="font-display text-3xl md:text-4xl font-extrabold">See our work before you decide</h2><p className="mt-4 text-blue-100 text-lg">Browse completed projects and see how we approach website design for different businesses.</p><Link to="/portfolio" className="inline-flex items-center gap-2 bg-white text-blue-700 font-bold rounded-xl px-7 py-4 mt-6">View Website Portfolio <ArrowRight size={18}/></Link></div></section>
   <Reviews/>
   <section className="py-20 bg-gray-50"><div className="max-w-4xl mx-auto px-5 md:px-8"><h2 className="font-display text-3xl md:text-4xl font-extrabold mb-8">Affordable web design FAQs</h2><div className="space-y-4">{faq.map(f=><details key={f.q} className="bg-white border border-gray-200 rounded-xl p-5"><summary className="font-bold text-lg cursor-pointer">{f.q}</summary><p className="mt-4 text-gray-600 leading-relaxed">{f.a}</p></details>)}</div></div></section>
   <section className="py-16 bg-slate-950 text-white text-center"><div className="max-w-4xl mx-auto px-5"><h2 className="font-display text-3xl md:text-4xl font-extrabold">Ready to get your business online?</h2><p className="text-gray-300 text-lg mt-4">Tell us what you need. Get a free quote and a clear plan for your next website.</p><div className="flex flex-wrap justify-center gap-3 mt-7"><Link to="#contact" className="btn-primary px-7 py-4 rounded-xl font-bold">Request My Free Quote</Link><a href="sms:8302905856" className="btn-secondary px-6 py-4 rounded-xl font-bold inline-flex gap-2 items-center"><MessageCircle size={18}/> Text Us</a></div></div></section>
   <ContactForm serviceArea="United States (nationwide)"/>
 </div>;
}
