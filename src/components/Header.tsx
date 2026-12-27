import { useState, useEffect, useRef } from "react";
import type { FormEvent } from "react";
import { saveLead } from "../services/leadService";
import { Menu, X, Phone, Mail } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/src/lib/utils";
import Logo from "./Logo";
import { Link, useLocation } from "react-router-dom";

type DealTurnstile = {render:(el:HTMLElement,options:Record<string,unknown>)=>string;execute:(id:string)=>void;remove:(id:string)=>void};
const dealApi = () => (window as unknown as {turnstile?:DealTurnstile}).turnstile;
async function dealToken(el:HTMLElement):Promise<string>{
  if(!dealApi()){
    let script=document.querySelector<HTMLScriptElement>('script[src*="challenges.cloudflare.com/turnstile/"]');
    if(!script){script=document.createElement("script");script.src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";script.async=true;document.head.appendChild(script);}
    await new Promise<void>((resolve,reject)=>{const start=Date.now();const timer=window.setInterval(()=>{if(dealApi()){clearInterval(timer);resolve();}else if(Date.now()-start>15000){clearInterval(timer);reject(new Error("Spam protection unavailable"));}},100);});
  }
  const api=dealApi()!;
  return new Promise<string>((resolve,reject)=>{
    let id:string|undefined;
    const finish=(token?:string)=>{clearTimeout(timer);if(id!==undefined)api.remove(id);if(token)resolve(token);else reject(new Error("Spam check failed"));};
    const timer=window.setTimeout(()=>finish(),90000);
    try{id=api.render(el,{sitekey:"0x4AAAAAAHDf8_FQRpfL444j",execution:"execute",appearance:"interaction-only",callback:(token:string)=>finish(token),"error-callback":()=>finish(),"expired-callback":()=>finish()});api.execute(id);}catch{finish();}
  });
}

const OFFER_END = Date.parse("2027-01-01T00:00:00-06:00");
const OFFER_SUBMITTED_KEY = "jay-end-of-year-2026-offer-submitted";
function offerSubmitted() {
  try { return sessionStorage.getItem(OFFER_SUBMITTED_KEY) === "1"; } catch { return false; }
}
function markOfferSubmitted() {
  try { sessionStorage.setItem(OFFER_SUBMITTED_KEY, "1"); } catch { /* storage may be disabled */ }
}

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Industries", href: "/industries" },
  { name: "Portfolio", href: "/portfolio" },
  { name: "FAQ", href: "/faq" },
  { name: "Contact", href: "/contact" },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const [dealActive, setDealActive] = useState(() => Date.now() < OFFER_END);
  const [dealStatus, setDealStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const dealChallenge = useRef<HTMLDivElement>(null);
  const dealDialog = useRef<HTMLDialogElement>(null);
  const dealButton = useRef<HTMLButtonElement>(null);
  const shownForPage = useRef(false);
  const submittedOffer = useRef(offerSubmitted());

  const openDeal = () => {
    if (Date.now() >= OFFER_END) return;
    setIsOpen(false);
    shownForPage.current = true;
    if (dealDialog.current && !dealDialog.current.open) dealDialog.current.showModal();
  };

  useEffect(() => {
    if (!dealActive) return;
    const expiry = window.setTimeout(() => setDealActive(false), Math.max(0, OFFER_END - Date.now()));
    return () => window.clearTimeout(expiry);
  }, [dealActive]);

  // A new public page starts its own popup timer; hash navigation does not.
  useEffect(() => {
    shownForPage.current = false;
    if (dealDialog.current?.open) dealDialog.current.close();
    if (!dealActive || submittedOffer.current || offerSubmitted()) return;
    const popup = window.setTimeout(() => {
      if (!shownForPage.current && !submittedOffer.current && Date.now() < OFFER_END && dealDialog.current && !dealDialog.current.open) {
        shownForPage.current = true;
        dealDialog.current.showModal();
      }
    }, 7000);
    return () => window.clearTimeout(popup);
  }, [dealActive, location.pathname]);

  const submitDeal = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (dealStatus === "sending" || dealStatus === "success") return;
    if (Date.now() >= OFFER_END) { setDealActive(false); return; }
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const businessName = String(data.get("businessName") || "").trim();
    if (!name || !email || !phone || !businessName) { setDealStatus("error"); return; }
    const message = "End-of-Year Website Blowout — $150 five-page website + $25/month hosting. Offer ends December 31, 2026. Requested from " + location.pathname;
    setDealStatus("sending");
    const [hubResult, adminResult, emailResult] = await Promise.allSettled([
      (async()=>{if(!dealChallenge.current)throw new Error("Spam check unavailable");const token=await dealToken(dealChallenge.current);const response=await fetch("https://leads.jayswebdesignservices.com/api/submit/jays-web-design",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name,email,phone,businessName,websiteType:"Business Site",message,source:"End-of-Year Website Blowout",page:window.location.href,turnstile:token})});if(!response.ok)throw new Error(await response.text());})(),
      saveLead({ name, email, phone, businessName, websiteType: "Business Site", projectDescription: message, source: "contact_form" }),
      fetch("https://formspree.io/f/mqegywzr", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ name, email, phone, businessName, websiteType: "Business Site", message, source: "End-of-Year Website Blowout" }),
      }).then(async response => {
        const result = await response.json();
        if (!response.ok || result.ok === false || result.errors?.length) throw new Error("Email delivery failed");
      }),
    ]);
    if (adminResult.status === "rejected") console.error("Offer admin lead capture failed", adminResult.reason);
    if (emailResult.status === "rejected") console.error("Offer email delivery failed", emailResult.reason);
    if (hubResult.status === "rejected") console.error("Offer Lead Hub delivery failed", hubResult.reason);
    const delivered = hubResult.status === "fulfilled" || adminResult.status === "fulfilled" || emailResult.status === "fulfilled";
    if (delivered) {
      submittedOffer.current = true;
      markOfferSubmitted();
    }
    setDealStatus(delivered ? "success" : "error");
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const isLinkActive = (href: string) => {
    if (href === "/") return location.pathname === "/";
    return location.pathname === href || location.pathname.startsWith(href + "/");
  };

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        scrolled 
          ? "bg-black/95 backdrop-blur-md py-2 shadow-2xl border-b border-white/10" 
          : "bg-transparent py-3 md:py-4"
      )}
    >
      {dealActive && (
        <div className={cn("bg-gradient-to-r from-slate-950 via-blue-950 to-slate-950 border-b border-amber-300/30 text-white text-center px-2 sm:px-4 py-2 mb-2", scrolled ? "-mt-2" : "-mt-3 md:-mt-4")}>
          <button ref={dealButton} type="button" onClick={openDeal} className="mx-auto flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs sm:text-sm font-semibold focus-visible:outline-2 focus-visible:outline-amber-300 rounded">
            <span className="text-amber-300 font-extrabold">🔥 END-OF-YEAR WEBSITE BLOWOUT</span>
            <span>5-page website <strong className="text-amber-300">$150</strong> + $25/mo hosting · Ends Dec. 31</span>
            <span className="rounded-full bg-amber-300 text-slate-950 px-3 py-1 font-extrabold hover:bg-amber-200">Claim Your Deal →</span>
          </button>
        </div>
      )}
      {dealActive && (
        <dialog ref={dealDialog} onClose={() => dealButton.current?.focus({ preventScroll: true })} aria-labelledby="deal-title" className="fixed inset-0 m-auto w-[calc(100%-24px)] max-w-md max-h-[90dvh] overflow-y-auto rounded-2xl bg-slate-950 text-white border border-blue-500/40 shadow-2xl backdrop:bg-black/75 p-0">
          <div className="relative p-5 sm:p-7">
            <button type="button" aria-label="Close website offer" onClick={() => dealDialog.current?.close()} className="absolute top-3 right-3 rounded-full p-2 text-slate-300 hover:bg-white/10 hover:text-white focus-visible:outline-2"><X size={22} /></button>
            <div className="text-center pt-3">
              <p className="text-amber-300 text-xs font-extrabold tracking-wider uppercase mb-2">End-of-Year Website Blowout</p>
              <h2 id="deal-title" className="font-display text-2xl sm:text-3xl font-extrabold leading-tight">Get a Professional 5-Page Website</h2>
              <p className="text-amber-300 text-5xl font-extrabold my-2">$150</p>
              <p className="text-white font-semibold">Just $25/month for hosting</p>
              <p className="text-slate-300 text-xs mt-2">Mobile-friendly · SEO-ready · Custom design</p>
              <p className="text-amber-200 text-xs mt-2 font-semibold">Offer ends December 31, 2026.</p>
            </div>
            {dealStatus === "success" ? (
              <div role="status" className="mt-5 bg-blue-950 border border-blue-500/30 rounded-xl p-4 text-center">
                <p className="font-bold text-lg text-amber-300">Your request is in!</p>
                <p className="text-slate-200 text-sm mt-1">We'll contact you to discuss your website and the next steps.</p>
                <button type="button" onClick={() => dealDialog.current?.close()} className="mt-4 w-full rounded-xl bg-amber-300 px-4 py-3 font-bold text-slate-950">Done</button>
              </div>
            ) : (
              <form onSubmit={submitDeal} className="mt-5 space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    { name: "name", label: "Full name", type: "text", auto: "name" },
                    { name: "businessName", label: "Business name", type: "text", auto: "organization" },
                    { name: "email", label: "Email", type: "email", auto: "email" },
                    { name: "phone", label: "Phone number", type: "tel", auto: "tel" },
                  ].map(field => (
                    <label className="block text-xs font-semibold text-slate-200" key={field.name}>
                      {field.label}
                      <input required name={field.name} type={field.type} autoComplete={field.auto} maxLength={field.name === "phone" ? 40 : 200} className="mt-1 w-full rounded-lg border border-slate-600 bg-slate-900 px-3 py-2.5 text-base text-white focus:outline-none focus:ring-2 focus:ring-blue-400" />
                    </label>
                  ))}
                </div>
                <div ref={dealChallenge} />
                <button type="submit" disabled={dealStatus === "sending"} className="w-full rounded-xl bg-amber-300 hover:bg-amber-200 disabled:opacity-60 px-4 py-3 font-extrabold text-slate-950 transition-colors">{dealStatus === "sending" ? "Sending your request…" : "Claim My $150 Website Deal"}</button>
                {dealStatus === "error" && <p role="alert" className="text-sm text-red-300">Your request could not be sent. Please try again or call <a className="underline" href="tel:8302905856">(830) 290-5856</a>.</p>}
                <p className="text-center text-xs text-slate-300">No payment required to submit. We'll contact you about your website.</p>
              </form>
            )}
          </div>
        </dialog>
      )}
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <Logo light size="md" className="scale-105 md:scale-110 origin-left" />
          </Link>

          <nav className="hidden lg:flex items-center gap-4 xl:gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className={cn(
                  "text-sm font-medium transition-colors",
                  isLinkActive(link.href) ? "text-blue-400" : "text-gray-300 hover:text-blue-400"
                )}
              >
                {link.name}
              </Link>
            ))}
            <a
              href="tel:8302905856"
              className="btn-primary btn-glow px-5 py-2 rounded-full text-sm font-semibold"
            >
              Start Your Build
            </a>
          </nav>

          <button
            className="lg:hidden text-white p-2"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-black border-t border-gray-800 overflow-hidden"
          >
            <div className="container mx-auto px-4 py-6 flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  className={cn(
                    "text-lg font-medium py-2 transition-colors",
                    isLinkActive(link.href) ? "text-blue-400" : "text-gray-300 hover:text-blue-400"
                  )}
                >
                  {link.name}
                </Link>
              ))}
              <a
                href="tel:8302905856"
                className="btn-primary btn-glow text-center py-3 rounded-xl font-bold mt-2"
                onClick={() => setIsOpen(false)}
              >
                Start Your Build
              </a>
              <div className="flex flex-col gap-3 mt-4 pt-4 border-t border-gray-800 text-gray-400 text-sm">
                <div className="flex items-center gap-2">
                  <Phone size={16} className="text-blue-500" />
                  (830) 290-5856
                </div>
                <div className="flex items-center gap-2">
                  <Mail size={16} className="text-blue-500" />
                  jaywebdesignsa@gmail.com
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
