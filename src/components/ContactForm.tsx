import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Send, CheckCircle, AlertCircle, Loader2, Phone, Mail, Globe, MessageSquare } from "lucide-react";
import { useForm, ValidationError } from '@formspree/react';
import { saveLead } from "../services/leadService";

type TurnstileApi = { render: (el: HTMLElement, options: Record<string, unknown>) => string; execute: (id: string) => void; reset: (id: string) => void; remove: (id: string) => void };
const getTurnstile = () => (window as unknown as { turnstile?: TurnstileApi }).turnstile;

export default function ContactForm({ serviceArea }: { serviceArea?: string } = {}) {
  const [state, handleFormspreeSubmit] = useForm('mqegywzr');
  const testParams = new URLSearchParams(typeof window !== "undefined" ? window.location.search : "");
  const formSubmitTest = testParams.get("formsubmit-test") === "1";
  const formSubmitTestSent = formSubmitTest && testParams.get("estimate") === "sent";
  const formSubmitReturn = formSubmitTest ? `${window.location.origin}${window.location.pathname}?formsubmit-test=1&estimate=sent#contact` : "";
  const challengeRef = React.useRef<HTMLDivElement>(null);
  const widgetRef = React.useRef<string | null>(null);
  const pendingRef = React.useRef<{resolve: (token: string) => void; reject: (error: Error) => void} | null>(null);
  React.useEffect(() => {
    if (formSubmitTest) return;
    let disposed = false;
    const mount = () => {
      const api = getTurnstile();
      if (disposed || !api || !challengeRef.current || widgetRef.current !== null) return;
      widgetRef.current = api.render(challengeRef.current, {
        sitekey: "0x4AAAAAAHDf8_FQRpfL444j", execution: "execute", appearance: "interaction-only",
        callback: (token: string) => pendingRef.current?.resolve(token),
        "error-callback": () => pendingRef.current?.reject(new Error("Spam check failed")),
        "expired-callback": () => pendingRef.current?.reject(new Error("Spam check expired"))
      });
    };
    let script = document.querySelector<HTMLScriptElement>('script[src*="challenges.cloudflare.com/turnstile/"]');
    if (!script) {
      script = document.createElement("script");
      script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
      script.async = true;
      document.head.appendChild(script);
    }
    script.addEventListener("load", mount);
    mount();
    return () => {
      disposed = true;
      script?.removeEventListener("load", mount);
      if (widgetRef.current !== null) getTurnstile()?.remove(widgetRef.current);
      widgetRef.current = null;
    };
  }, [formSubmitTest]);
  const getToken = async () => {
    const api = getTurnstile(), id = widgetRef.current;
    if (!api || id === null) throw new Error("Spam protection is not ready");
    return new Promise<string>((resolve, reject) => {
      const timeout = window.setTimeout(() => { pendingRef.current = null; reject(new Error("Spam check timed out")); }, 90000);
      pendingRef.current = {
        resolve: token => { clearTimeout(timeout); pendingRef.current = null; resolve(token); },
        reject: error => { clearTimeout(timeout); pendingRef.current = null; reject(error); }
      };
      try { api.reset(id); api.execute(id); } catch (error) { pendingRef.current.reject(new Error(String(error))); }
    });
  };
  const [photos, setPhotos] = useState<File[]>([]);
  const [hubError, setHubError] = useState("");
  const [photoError, setPhotoError] = useState("");
  const [uploading, setUploading] = useState(false);
  const [delivery, setDelivery] = useState<"idle" | "sent" | "error">("idle");
  const [previews, setPreviews] = useState<string[]>([]);
  React.useEffect(() => {
    const urls = photos.map(file => URL.createObjectURL(file));
    setPreviews(urls);
    return () => urls.forEach(url => URL.revokeObjectURL(url));
  }, [photos]);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    businessName: "",
    websiteType: "Business Site",
    website: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    // Owner-requested test mode sends a native FormSubmit POST (with CAPTCHA).
    // Do not create an admin lead or send a duplicate through Formspree for tests.
    if (formSubmitTest) return;
    e.preventDefault();
    if (uploading || photoError) return;
    setUploading(true);
    setDelivery("idle");
    setHubError("");
    const nativeForm = e.currentTarget;

    // Start both delivery paths immediately. The API stores the lead for the
    // admin panel, while Formspree sends the email notification backup.
    const formspreeRequest = handleFormspreeSubmit(e);
    const payload = { ...formData, serviceArea: serviceArea || "", _subject: "New website inquiry", _template: "table" };
    const multipart = new FormData();
    Object.entries(payload).forEach(([key, value]) => multipart.append(key, value));
    photos.forEach((file, i) => multipart.append("attachment" + (i + 1), file, file.name));
    const formSubmitRequest = photos.length ? Promise.resolve() : fetch("https://formsubmit.co/ajax/jayswebdesignsa@gmail.com", {
      method: "POST",
      headers: photos.length ? { Accept: "application/json" } : { "Content-Type": "application/json", Accept: "application/json" },
      body: photos.length ? multipart : JSON.stringify(payload)
    }).then(async response => {
      const result = await response.json();
      if (!response.ok || String(result.success) !== "true") throw new Error(result.message || "FormSubmit failed");
    });
    const hubRequest = getToken().then(token => fetch("https://jays-lead-hub.trishmarie002.workers.dev/api/submit/jays-web-design", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...formData, serviceArea: serviceArea || "", source: window.location.href, turnstile: token })
    })).then(async response => {
      if (!response.ok) throw new Error("Lead Hub: " + (await response.text()));
    });
    const leadRequest = saveLead({
        name: formData.name,
        phone: formData.phone,
        businessName: formData.businessName,
        websiteType: formData.websiteType,
        email: formData.email,
        website: formData.website,
        projectDescription: serviceArea ? `Service area: ${serviceArea}\n${formData.message}` : formData.message,
        source: "contact_form"
      });

    const [leadResult, emailResult, photoResult, hubResult] = await Promise.allSettled([leadRequest, formspreeRequest, formSubmitRequest, hubRequest]);
    if (hubResult.status === "rejected") { console.error("Lead Hub delivery failed:", hubResult.reason); setHubError(String(hubResult.reason)); }
    if (photos.length) {
      const transfer = new DataTransfer();
      photos.forEach(file => transfer.items.add(file));
      const input = nativeForm.querySelector<HTMLInputElement>("#native-attachments");
      if (!input) { setUploading(false); setDelivery("error"); return; }
      input.files = transfer.files;
      HTMLFormElement.prototype.submit.call(nativeForm);
      return;
    }
    setUploading(false);
    setDelivery(hubResult.status === "fulfilled" || photoResult.status === "fulfilled" || emailResult.status === "fulfilled" ? "sent" : "error");
    if (photoResult.status === "fulfilled") setPhotos([]);
    if (leadResult.status === "rejected") {
      console.error("Admin lead capture failed:", leadResult.reason);
    }
    if (emailResult.status === "rejected") {
      console.error("Contact email delivery failed:", emailResult.reason);
    }
  };

  // Handle local state for input values while using Formspree's handleSubmit
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <section id="contact" className="scroll-mt-56 py-20 md:py-24 bg-black relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/20 blur-[120px] rounded-full -z-0" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-900/20 blur-[120px] rounded-full -z-0" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-12 md:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-blue-500 font-bold tracking-widest uppercase text-sm">{serviceArea ? "Free Website Quote" : "Free Site Review"}</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white mt-3 mb-6 font-display tracking-tight leading-tight">{serviceArea ? `Get Your Free Website Quote — ${serviceArea}` : "Ready for a Strategy Chat?"}</h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-base md:text-lg">
              {serviceArea ? "Tell us about your business. No payment required. No obligation." : "Stop settling for average. Speak directly with the designer and let’s build a digital presence that actually moves the needle for your business."}
            </p>
          </motion.div>
        </div>

        <div className="max-w-6xl mx-auto bg-gray-900/50 backdrop-blur-xl rounded-3xl md:rounded-[3rem] overflow-hidden border border-white/10 shadow-2xl flex flex-col lg:flex-row">
          {/* Left Sidebar - Info */}
          <div className="lg:w-1/3 bg-gradient-to-br from-blue-600 to-blue-800 p-8 md:p-12 text-white flex flex-col justify-between relative overflow-hidden">
            <div className="relative z-10">
              <h3 className="text-2xl md:text-3xl font-bold mb-4 md:mb-6">Contact Details</h3>
              <p className="text-blue-100 mb-8 md:mb-10 text-sm md:text-base">
                Prefer a direct conversation? Reach out via any of these channels.
              </p>
              
              <div className="space-y-6 md:space-y-8">
                <a href="mailto:jayswebdesignsa@gmail.com" className="flex items-center gap-4 md:gap-5 group">
                  <div className="w-10 h-10 md:w-12 md:h-12 bg-white/10 rounded-xl md:rounded-2xl flex items-center justify-center group-hover:bg-white group-hover:text-blue-600 transition-all">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="text-blue-200 text-[10px] font-bold uppercase tracking-wider">Email Me</p>
                    <p className="font-bold text-base md:text-lg break-all">jayswebdesignsa@gmail.com</p>
                  </div>
                </a>
                <a href="tel:8302905856" className="flex items-center gap-4 md:gap-5 group">
                  <div className="w-10 h-10 md:w-12 md:h-12 bg-white/10 rounded-xl md:rounded-2xl flex items-center justify-center group-hover:bg-white group-hover:text-blue-600 transition-all">
                    <Phone size={20} />
                  </div>
                  <div>
                    <p className="text-blue-200 text-[10px] font-bold uppercase tracking-wider">Call Me</p>
                    <p className="font-bold text-base md:text-lg">(830) 290-5856</p>
                  </div>
                </a>
                <div className="flex items-center gap-4 md:gap-5">
                  <div className="w-10 h-10 md:w-12 md:h-12 bg-white/10 rounded-xl md:rounded-2xl flex items-center justify-center">
                    <MessageSquare size={20} />
                  </div>
                  <div>
                    <p className="text-blue-200 text-[10px] font-bold uppercase tracking-wider">Response Time</p>
                    <p className="font-bold text-base md:text-lg">Under 24 Hours</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative z-10 mt-10 md:mt-12 pt-6 md:pt-8 border-t border-white/10">
              <div className="flex items-center gap-3 mb-2">
                <Globe size={18} className="text-blue-200" />
                <span className="font-bold text-sm md:text-base">Serving Nationwide</span>
              </div>
              <p className="text-blue-100 text-xs md:text-sm">Available across all 50 states & all time zones.</p>
            </div>

            {/* Decorative circles */}
            <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-blue-400/10 rounded-full blur-3xl" />
          </div>

          {/* Right Side - Form */}
          <div className="lg:w-2/3 p-8 md:p-16">
            <form onSubmit={handleSubmit} action="https://formsubmit.co/jayswebdesignsa@gmail.com" method="POST" encType="multipart/form-data" className="space-y-6 md:space-y-8">
              {!formSubmitTest && <>
                <input id="native-attachments" type="file" name="attachment" multiple hidden />
                <input type="hidden" name="_subject" value="New website inquiry with photos" />
                <input type="hidden" name="_template" value="table" />
                <input type="hidden" name="_next" value={typeof window !== "undefined" ? window.location.origin + window.location.pathname + "?photos=sent#contact" : ""} />
              </>}
              {formSubmitTest && (
                <>
                  <div className="rounded-xl border border-blue-400/30 bg-blue-500/10 text-blue-100 p-4 text-sm" role="status">
                    {formSubmitTestSent ? "FormSubmit returned a successful test confirmation. Check your inbox to confirm delivery." : "FormSubmit test mode. Use sample details only. This test sends directly by email and does not enter your admin lead database."}
                  </div>
                  <input type="hidden" name="_subject" value="TEST: Jay's Web Design FormSubmit activation" />
                  <input type="hidden" name="_template" value="table" />
                  <input type="hidden" name="_next" value={formSubmitReturn} />
                  <input name="_honey" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ display: "none" }} />
                </>
              )}
              {serviceArea && <input type="hidden" name="serviceArea" value={serviceArea} />}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                <div className="space-y-2 md:space-y-3">
                  <label className="text-[10px] md:text-sm font-bold text-gray-400 uppercase tracking-widest ml-1">Full Name</label>
                  <input
                    required
                    id="name"
                    name="name"
                    type="text"
                    placeholder="e.g. John Smith"
                    className="w-full bg-white/5 border border-white/10 rounded-xl md:rounded-2xl px-5 md:px-6 py-3 md:py-4 text-white focus:outline-none focus:border-blue-500 focus:bg-white/10 transition-all placeholder:text-gray-600 text-sm md:text-base"
                    value={formData.name}
                    onChange={handleInputChange}
                  />
                  <ValidationError prefix="Name" field="name" errors={state.errors} className="text-red-400 text-xs mt-1 ml-1" />
                </div>
                <div className="space-y-2 md:space-y-3">
                  <label className="text-[10px] md:text-sm font-bold text-gray-400 uppercase tracking-widest ml-1">Email Address</label>
                  <input
                    required
                    id="email"
                    name="email"
                    type="email"
                    placeholder="e.g. john@company.com"
                    className="w-full bg-white/5 border border-white/10 rounded-xl md:rounded-2xl px-5 md:px-6 py-3 md:py-4 text-white focus:outline-none focus:border-blue-500 focus:bg-white/10 transition-all placeholder:text-gray-600 text-sm md:text-base"
                    value={formData.email}
                    onChange={handleInputChange}
                  />
                  <ValidationError prefix="Email" field="email" errors={state.errors} className="text-red-400 text-xs mt-1 ml-1" />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                <div className="space-y-2 md:space-y-3">
                  <label className="text-[10px] md:text-sm font-bold text-gray-400 uppercase tracking-widest ml-1">Business Name</label>
                  <input
                    required
                    id="businessName"
                    name="businessName"
                    type="text"
                    placeholder="Your Business Name"
                    className="w-full bg-white/5 border border-white/10 rounded-xl md:rounded-2xl px-5 md:px-6 py-3 md:py-4 text-white focus:outline-none focus:border-blue-500 focus:bg-white/10 transition-all placeholder:text-gray-600 text-sm md:text-base"
                    value={formData.businessName}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="space-y-2 md:space-y-3">
                  <label className="text-[10px] md:text-sm font-bold text-gray-400 uppercase tracking-widest ml-1">Type of Website</label>
                  <select
                    id="websiteType"
                    name="websiteType"
                    className="w-full bg-white/5 border border-white/10 rounded-xl md:rounded-2xl px-5 md:px-6 py-3 md:py-4 text-white focus:outline-none focus:border-blue-500 focus:bg-white/10 transition-all text-sm md:text-base appearance-none"
                    value={formData.websiteType}
                    onChange={(e) => setFormData(prev => ({ ...prev, websiteType: e.target.value }))}
                  >
                    <option value="Business Site">Business Website</option>
                    <option value="E-commerce">E-commerce / Online Store</option>
                    <option value="Landing Page">Landing Page</option>
                    <option value="Portfolio">Portfolio</option>
                    <option value="Other">Other Custom Project</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                <div className="space-y-2 md:space-y-3">
                  <label className="text-[10px] md:text-sm font-bold text-gray-400 uppercase tracking-widest ml-1">Phone Number</label>
                  <input
                    required
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="(830) 000-0000"
                    className="w-full bg-white/5 border border-white/10 rounded-xl md:rounded-2xl px-5 md:px-6 py-3 md:py-4 text-white focus:outline-none focus:border-blue-500 focus:bg-white/10 transition-all placeholder:text-gray-600 text-sm md:text-base"
                    value={formData.phone}
                    onChange={handleInputChange}
                  />
                  <ValidationError prefix="Phone" field="phone" errors={state.errors} className="text-red-400 text-xs mt-1 ml-1" />
                </div>
                <div className="space-y-2 md:space-y-3">
                  <label className="text-[10px] md:text-sm font-bold text-gray-400 uppercase tracking-widest ml-1">Current Website <span className="text-gray-600 text-[10px] ml-1">(Optional)</span></label>
                  <input
                    id="website"
                    name="website"
                    type="url"
                    placeholder="https://example.com"
                    className="w-full bg-white/5 border border-white/10 rounded-xl md:rounded-2xl px-5 md:px-6 py-3 md:py-4 text-white focus:outline-none focus:border-blue-500 focus:bg-white/10 transition-all placeholder:text-gray-600 text-sm md:text-base"
                    value={formData.website}
                    onChange={handleInputChange}
                  />
                  <ValidationError prefix="Website" field="website" errors={state.errors} className="text-red-400 text-xs mt-1 ml-1" />
                </div>
              </div>

              <div className="space-y-2 md:space-y-3">
                <label className="text-[10px] md:text-sm font-bold text-gray-400 uppercase tracking-widest ml-1">What’s the #1 thing you want your new website to achieve?</label>
                <textarea
                  required={!serviceArea}
                  id="message"
                  name="message"
                  rows={4}
                  placeholder="e.g. I want to double my monthly leads, rank #1 for my core services nationwide, or automate my booking process."
                  className="w-full bg-white/5 border border-white/10 rounded-xl md:rounded-2xl px-5 md:px-6 py-3 md:py-4 text-white focus:outline-none focus:border-blue-500 focus:bg-white/10 transition-all resize-none placeholder:text-gray-600 text-sm md:text-base"
                  value={formData.message}
                  onChange={handleInputChange}
                />
                <ValidationError prefix="Message" field="message" errors={state.errors} className="text-red-400 text-xs mt-1 ml-1" />
              </div>

              {!formSubmitTest && (
                <div className="space-y-3">
                  <label htmlFor="project-photos" className="text-sm font-bold text-gray-400 uppercase tracking-widest">Project Photos (Optional)</label>
                  <input id="project-photos" type="file" multiple accept="image/jpeg,image/png,image/webp" disabled={uploading}
                    className="block w-full text-sm text-gray-300 file:mr-4 file:rounded-lg file:border-0 file:bg-blue-600 file:px-4 file:py-3 file:text-white"
                    onChange={e => {
                      const next = [...photos, ...Array.from(e.target.files || [])];
                      e.target.value = "";
                      if (next.some(f => !["image/jpeg","image/png","image/webp"].includes(f.type)) || next.reduce((sum,f) => sum + f.size,0) > 10000000 || next.length > 10) {
                        setPhotoError("Choose up to 10 JPG, PNG or WEBP images, totaling no more than 10 MB.");
                        return;
                      }
                      setPhotoError("");
                      setPhotos(next);
                    }} />
                  <p className="text-xs text-gray-400">Up to 10 photos, 10 MB combined.</p>
                  {photoError && <p role="alert" className="text-red-400 text-sm">{photoError} <button type="button" onClick={() => setPhotoError("")}>Dismiss</button></p>}
                  <div className="grid grid-cols-3 gap-3">
                    {photos.map((file,i) => <div key={i} className="min-w-0"><img src={previews[i]} alt={file.name} className="w-full h-24 object-cover rounded-lg" /><button type="button" disabled={uploading} className="text-sm text-blue-300" onClick={() => {setPhotos(p => p.filter((_,j) => i !== j)); setPhotoError("");}}>Remove</button></div>)}
                  </div>
                </div>
              )}
              {!formSubmitTest && <div ref={challengeRef} />}
              <button
                disabled={state.submitting || uploading || !!photoError}
                type="submit"
                className="w-full btn-primary btn-glow py-4 md:py-5 rounded-xl md:rounded-2xl flex items-center justify-center gap-3 text-lg md:text-xl"
              >
                {(state.submitting || uploading) ? (
                  <Loader2 className="animate-spin" />
                ) : (
                  <>
                    {formSubmitTest ? "Send FormSubmit Test" : serviceArea ? "Get My FREE Website Quote" : "Submit Form"}
                    <Send size={22} />
                  </>
                )}
              </button>

              {hubError && <p role="alert" className="text-amber-300 text-sm">Lead Hub: {hubError}</p>}
              <AnimatePresence>
                {(testParams.get("photos") === "sent" || delivery === "sent" || (state.succeeded && delivery === "idle" && !uploading)) && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-3 text-green-400 bg-green-400/10 p-5 rounded-2xl border border-green-400/20"
                  >
                    <CheckCircle size={24} />
                    <span className="font-medium">Success! I'll be in touch within 24 hours.</span>
                  </motion.div>
                )}

                {(delivery === "error" || (state.errors && delivery === "idle" && !uploading)) && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="space-y-4"
                  >
                    <div className="flex items-center gap-3 text-red-400 bg-red-400/10 p-5 rounded-2xl border border-red-400/20">
                      <AlertCircle size={24} />
                      <span className="font-medium">Email delivery could not be confirmed. Please try again or contact us directly.</span>
                    </div>
                    <a 
                      href={`mailto:jayswebdesignsa@gmail.com?subject=Project Inquiry from ${formData.name}&body=Name: ${formData.name}%0D%0APhone: ${formData.phone}%0D%0AWebsite: ${formData.website}%0D%0AMessage: ${formData.message}`}
                      className="w-full bg-white text-black font-bold py-4 rounded-2xl transition-all flex items-center justify-center gap-3 hover:bg-gray-200"
                    >
                      Send via Email App
                      <Mail size={20} />
                    </a>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
