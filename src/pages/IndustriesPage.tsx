import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, Phone, Search, MapPin, Smartphone, Camera, ClipboardList } from "lucide-react";
import { industryPages } from "../data/industryPages";
const groups = [
  {
    "n": "01",
    "name": "Construction & trades",
    "hook": "Explore website design tailored to your business.",
    "businesses": [
      "Roofing companies",
      "General contractors",
      "Home remodelers",
      "Concrete contractors",
      "Excavation companies",
      "Land clearing companies",
      "Demolition contractors",
      "Fence installers",
      "Painters",
      "Flooring installers",
      "Drywall contractors",
      "Welders",
      "Glass installers",
      "Siding contractors",
      "Gutter installers",
      "Insulation contractors",
      "Masonry contractors",
      "Deck builders",
      "Cabinet makers",
      "Foundation repair companies"
    ],
    "features": [
      "Mobile-friendly design",
      "Industry-specific content",
      "Quote and contact options"
    ]
  },
  {
    "n": "02",
    "name": "Home & property services",
    "hook": "Explore website design tailored to your business.",
    "businesses": [
      "Plumbers",
      "HVAC companies",
      "Electricians",
      "Appliance repair companies",
      "Water heater installers",
      "Water softener companies",
      "Pool cleaning companies",
      "Landscapers",
      "Tree services",
      "Lawn care companies",
      "Pest control companies",
      "Pressure washing companies",
      "House cleaning companies",
      "Junk removal companies",
      "Handyman services",
      "Garage door repair companies",
      "Snow removal companies",
      "Septic services",
      "Chimney sweep companies",
      "Home inspectors"
    ],
    "features": [
      "Mobile-friendly design",
      "Industry-specific content",
      "Quote and contact options"
    ]
  },
  {
    "n": "03",
    "name": "Automotive & transportation",
    "hook": "Explore website design tailored to your business.",
    "businesses": [
      "Auto repair shops",
      "Mobile mechanics",
      "Tire shops",
      "Auto detailers",
      "Towing companies",
      "Junk car buyers",
      "Trucking companies",
      "Moving companies",
      "Hauling services",
      "Limousine services",
      "Auto glass repair companies",
      "Mobile car wash companies",
      "Driving schools",
      "Courier services",
      "Roadside assistance companies"
    ],
    "features": [
      "Mobile-friendly design",
      "Industry-specific content",
      "Quote and contact options"
    ]
  },
  {
    "n": "04",
    "name": "Professional & commercial services",
    "hook": "Explore website design tailored to your business.",
    "businesses": [
      "Security guard companies",
      "Commercial cleaning companies",
      "Property management companies",
      "Real estate agents",
      "Insurance agencies",
      "Accountants",
      "Bookkeepers",
      "Law firms",
      "Business consultants",
      "Staffing agencies",
      "IT service providers",
      "Marketing agencies",
      "Notary services",
      "Translation services",
      "Commercial refrigeration companies"
    ],
    "features": [
      "Mobile-friendly design",
      "Industry-specific content",
      "Quote and contact options"
    ]
  },
  {
    "n": "05",
    "name": "Personal, wellness & pet services",
    "hook": "Explore website design tailored to your business.",
    "businesses": [
      "Barbershops",
      "Hair salons",
      "Nail salons",
      "Estheticians",
      "Massage therapists",
      "Fitness trainers",
      "Gyms",
      "Dental offices",
      "Chiropractors",
      "Pet groomers",
      "Pet sitters",
      "Dog trainers",
      "Veterinary clinics",
      "Tutoring services",
      "Childcare centers"
    ],
    "features": [
      "Mobile-friendly design",
      "Industry-specific content",
      "Quote and contact options"
    ]
  },
  {
    "n": "06",
    "name": "Food, events & hospitality",
    "hook": "Explore website design tailored to your business.",
    "businesses": [
      "Restaurants",
      "Food trucks",
      "Caterers",
      "Bakeries",
      "Event planners",
      "Party rental companies",
      "Photographers",
      "Wedding venues",
      "Vacation rental managers",
      "DJ services",
      "Florists",
      "Videographers",
      "Travel agencies",
      "Cleaning restoration companies",
      "Laundry and dry cleaning services"
    ],
    "features": [
      "Mobile-friendly design",
      "Industry-specific content",
      "Quote and contact options"
    ]
  }
];
const essentials = [
{icon: Smartphone,title:"Make every mobile visit count",text:"Put call, text and quote buttons where customers can reach them without hunting through your site."},
{icon: MapPin,title:"Get found in the areas you serve",text:"Organize your services and genuine coverage areas with descriptive headings, useful local content and SEO-friendly pages."},
{icon: Camera,title:"Show the quality of your work",text:"Use your own project photos, before-and-after galleries and authentic customer reviews to help people make a decision."},
{icon: ClipboardList,title:"Make requesting a quote simple",text:"Build inquiry forms around your business, whether you need a property address, job type, appointment or project details."}
];
const questions = [
["Do you build websites for service-based businesses?","Yes. We work with contractors, home service providers, commercial companies and other small businesses throughout the United States."],
["Can my website cover multiple cities?","Yes. We can organize service areas around the locations you actually serve and create useful, distinct location content where appropriate."],
["Can you redesign my existing website?","Yes. We can review your current design, mobile experience, service pages and contact process to recommend improvements."],
["What if my industry is not listed?","Contact us with your business type and goals. We can discuss a website plan suited to how your customers find and hire you."]
];
export default function IndustriesPage(){
 const [search,setSearch]=useState("");
 const term=search.trim().toLowerCase();
 const filtered=groups.map(g=>({...g,businesses: g.name.toLowerCase().includes(term)?g.businesses:g.businesses.filter(x=>x.toLowerCase().includes(term))})).filter(g=>g.businesses.length);
 const title="Web Design for Service Businesses & Contractors | Jay's Web Design Services";
 const description="Custom web design for contractors, home services, automotive, professional services and small businesses nationwide. Explore industries and request a free quote.";
 useEffect(()=>{document.title=title;},[]);
 return <div className="bg-white">
 <Helmet><title>{title}</title><meta name="description" content={description}/><link rel="canonical" href="https://jayswebdesignservices.com/industries"/><meta property="og:title" content={title}/><meta property="og:description" content={description}/><meta property="og:url" content="https://jayswebdesignservices.com/industries"/><meta name="twitter:title" content={title}/><meta name="twitter:description" content={description}/></Helmet>
 <section className="bg-black text-white pt-48 md:pt-56 pb-20 relative overflow-hidden">
 <div className="absolute inset-0 pointer-events-none bg-gradient-to-br from-blue-950/60 via-black to-black"/>
 <div className="container mx-auto px-5 md:px-8 relative max-w-7xl grid lg:grid-cols-[1.25fr_1fr] gap-12 items-center">
 <div><nav aria-label="Breadcrumb" className="text-sm text-gray-400 mb-7"><Link to="/">Home</Link> / Industries</nav><span className="text-blue-400 uppercase font-bold tracking-widest text-sm">Built for businesses that do real work</span><h1 className="text-4xl md:text-6xl font-extrabold font-display tracking-tight leading-tight mt-5">You do the work.<br/><span className="text-blue-400">Your website should bring in the inquiries.</span></h1><p className="text-lg text-gray-300 leading-relaxed mt-6 max-w-2xl">From roofers and plumbers to cleaning companies and local contractors, we build websites around how your customers search, compare and hire. Based in Texas. Available nationwide.</p><div className="flex flex-wrap gap-4 mt-8"><Link to="/contact" className="btn-primary px-7 py-4 rounded-xl font-bold inline-flex items-center gap-2">Get a Free Quote <ArrowRight size={18}/></Link><Link to="/portfolio" className="border border-white/30 px-7 py-4 rounded-xl font-bold">See Our Work</Link></div></div>
 <div className="rounded-3xl border border-blue-400/20 bg-gray-900/80 p-8 md:p-10"><span className="text-blue-400 font-bold text-sm uppercase tracking-widest">Designed around your customers</span><h2 className="text-3xl font-bold mt-4 mb-7">From search to phone call.</h2>{["Clear services and coverage areas","Mobile-friendly call and quote options","Real project photos and credibility","SEO-ready page structure"].map(x=><div key={x} className="flex items-center gap-3 border-b border-white/10 py-4 text-gray-200"><CheckCircle2 className="text-blue-400 shrink-0" size={21}/>{x}</div>)}</div>
 </div></section>
 <section className="py-20 bg-gray-50"><div className="container mx-auto px-5 md:px-8 max-w-7xl"><div className="max-w-3xl mb-10"><span className="uppercase text-blue-600 font-bold tracking-widest text-sm">Find your business</span><h2 className="text-3xl md:text-5xl font-extrabold mt-3 mb-5">100 service business industries we serve</h2><p className="text-gray-600 text-lg">Your business is not a template. Choose your industry below to see the kinds of features we can build into your website.</p></div><label className="relative block max-w-xl mb-10"><Search size={21} className="absolute left-4 top-4 text-gray-500"/><input type="search" aria-label="Search business types" placeholder="Search your business type, e.g. roofing" value={search} onChange={e=>setSearch(e.target.value)} className="w-full bg-white border border-gray-300 rounded-xl py-4 pl-12 pr-4 text-gray-900 focus:outline-blue-600"/></label><div className="grid lg:grid-cols-2 gap-6">{filtered.map(g=><article key={g.n} className="bg-white border border-gray-200 rounded-3xl p-6 md:p-8 shadow-sm"><div className="flex items-start gap-4"><span className="bg-blue-100 text-blue-700 rounded-xl px-4 py-3 font-bold">{g.n}</span><div><h3 className="text-2xl font-extrabold text-black">{g.name}</h3><p className="text-gray-600 mt-2">{g.hook}</p></div></div><ul className="grid sm:grid-cols-2 gap-x-4 gap-y-3 mt-7">{g.businesses.map(x=><li key={x} className="flex items-start gap-2 text-sm text-gray-700"><CheckCircle2 size={16} className="text-blue-600 shrink-0 mt-0.5"/><Link className="text-blue-700 hover:underline font-medium" to={"/industries/"+industryPages.find(p=>p.name===x)!.slug}>{x}</Link></li>)}</ul><div className="mt-7 pt-5 border-t border-gray-100"><p className="text-xs uppercase tracking-wider font-bold text-gray-500 mb-3">Useful website features</p><div className="flex flex-wrap gap-2">{g.features.map(x=><span key={x} className="bg-gray-100 text-gray-700 text-xs font-medium rounded-full px-3 py-2">{x}</span>)}</div><Link to="/contact" className="inline-flex items-center gap-2 mt-6 text-blue-700 font-bold">Discuss your website <ArrowRight size={16}/></Link></div></article>)}</div>{!filtered.length&&<p className="text-gray-700 py-8">Don't see your industry? <Link className="text-blue-700 underline" to="/contact">Tell us about your business.</Link></p>}</div></section>
 <section className="py-20"><div className="container mx-auto px-5 md:px-8 max-w-7xl"><h2 className="text-3xl md:text-5xl font-extrabold max-w-3xl">What every service business website needs</h2><div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">{essentials.map(({icon:Icon,title,text})=><article key={title} className="border border-gray-200 rounded-2xl p-6"><Icon className="text-blue-600 mb-5" size={30}/><h3 className="font-bold text-xl mb-3">{title}</h3><p className="text-gray-600 leading-relaxed">{text}</p></article>)}</div></div></section>
 <section className="bg-black text-white py-16"><div className="container mx-auto px-5 max-w-6xl grid md:grid-cols-2 gap-10 items-center"><div><span className="text-blue-400 font-bold uppercase text-sm tracking-widest">Real work. Real designs.</span><h2 className="text-3xl md:text-4xl font-bold mt-4">See what we've built for service businesses.</h2><p className="text-gray-300 mt-4">Explore our portfolio of pool service, plumbing, remodeling, security and landscaping website designs.</p><Link to="/portfolio" className="inline-flex items-center gap-2 text-blue-400 font-bold mt-6">Explore the full portfolio <ArrowRight size={18}/></Link></div><div className="grid grid-cols-2 gap-4">{["inspirations-pool","pnf-water","alamo-renovations","eb3-snow"].map(x=><img key={x} src={"/portfolio-images/"+x+".png"} alt={x.replaceAll("-"," ")+" website design preview"} loading="lazy" className="w-full object-contain"/>)}</div></div></section>
 <section className="py-20"><div className="container mx-auto px-5 max-w-4xl"><h2 className="text-3xl md:text-4xl font-bold mb-8">Industry web design FAQs</h2>{questions.map(([q,a])=><details key={q} className="border-b border-gray-200 py-5"><summary className="cursor-pointer font-bold text-lg">{q}</summary><p className="text-gray-600 mt-4 leading-relaxed">{a}</p></details>)}<Link to="/faq" className="inline-block text-blue-700 font-bold mt-6">View all FAQs</Link></div></section>
 <section className="bg-blue-700 text-white py-16 text-center"><div className="container mx-auto px-5 max-w-3xl"><h2 className="text-3xl md:text-5xl font-extrabold">Your next customer is looking for a business like yours.</h2><p className="text-blue-100 mt-5 text-lg">Give them a website that makes it easy to choose you. Tell us about your business and get a quote based on your needs and budget.</p><div className="flex flex-wrap justify-center gap-4 mt-8"><Link to="/contact" className="bg-white text-blue-700 font-bold rounded-xl px-7 py-4">Request a Free Quote</Link><a href="tel:8302905856" className="border border-white/60 rounded-xl px-7 py-4 font-bold inline-flex items-center gap-2"><Phone size={18}/> (830) 290-5856</a></div></div></section>
 </div>;
}
