import { useState, type FormEvent } from "react";
import { Helmet } from "react-helmet-async";
import { useForm, ValidationError } from "@formspree/react";
import { useRef } from "react";
import { CheckCircle2, Gift, Loader2, Send, Users } from "lucide-react";
import { saveLead } from "../services/leadService";

const rewards = [
  { package: "1-Page Website", reward: 20, description: "With or without basic SEO" },
  { package: "3-Page Website", reward: 40, description: "With or without basic SEO" },
  { package: "5-Page Website", reward: 60, description: "With or without basic SEO" },
  { package: "10-Page Website", reward: 80, description: "With or without basic SEO" },
  { package: "E-Commerce Store", reward: 100, description: "Online store with up to 100 products" },
  { package: "Logo Design Only", reward: 20, description: "Standalone $150 logo package" },
];

export default function ReferralRewards() {
  const [state, handleFormspreeSubmit] = useForm("mqegywzr");
  const challenge=useRef<HTMLDivElement>(null);
  const [hubBusy,setHubBusy]=useState(false);
  const [hubSent,setHubSent]=useState(false);
  const [hubError,setHubError]=useState("");
  async function sendHub(payload: Record<string,string>){
    const w=window as any;
    if(!w.turnstile){await new Promise<void>((resolve,reject)=>{let script=document.querySelector<HTMLScriptElement>('script[src*="challenges.cloudflare.com/turnstile/"]');const timer=window.setTimeout(()=>reject(new Error("Security check unavailable")),15000);const done=()=>{clearTimeout(timer);resolve()};if(!script){script=document.createElement("script");script.src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";script.async=true;script.addEventListener("load",done,{once:true});document.head.appendChild(script)}else{script.addEventListener("load",done,{once:true});if(w.turnstile)done()}})}
    if(!challenge.current||!w.turnstile)throw new Error("Security check unavailable");
    let id:string|undefined;let timer:number|undefined;
    try{const token=await new Promise<string>((resolve,reject)=>{timer=window.setTimeout(()=>reject(new Error("Security check timed out")),90000);id=w.turnstile.render(challenge.current,{sitekey:"0x4AAAAAAHDf8_FQRpfL444j",execution:"execute",appearance:"interaction-only",callback:resolve,"error-callback":()=>reject(new Error("Security check failed")),"expired-callback":()=>reject(new Error("Security check expired"))});w.turnstile.execute(id)});
    const response=await fetch("https://leads.jayswebdesignservices.com/api/submit/jays-web-design",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...payload,page:window.location.href,turnstile:token})});const result=await response.json();if(!response.ok||!result.ok)throw new Error(result.error||"Unable to send request");
    }finally{clearTimeout(timer);if(id!==undefined)w.turnstile.remove(id)}
  }
  const [formData, setFormData] = useState({
    referrerName: "",
    referrerEmail: "",
    referrerPhone: "",
    referredName: "",
    referredBusiness: "",
    referredPhone: "",
    referredEmail: "",
    rewardPreference: "Full reward to me",
    splitWithName: "",
    splitWithContact: "",
  });

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if(hubBusy)return;setHubBusy(true);setHubError("");
    const details = [
      `Referred by: ${formData.referrerName}`,
      `Referrer phone: ${formData.referrerPhone}`,
      `Referrer email: ${formData.referrerEmail}`,
      `Referred contact: ${formData.referredName}`,
      `Referred email: ${formData.referredEmail || "Not provided"}`,
      `Reward preference: ${formData.rewardPreference}`,
      `Split with: ${formData.rewardPreference === "Split reward" ? `${formData.splitWithName} (${formData.splitWithContact})` : "Not applicable"}`,
    ].join(" | ");

    const formspreeSubmission = handleFormspreeSubmit(event);

    void saveLead({
        name: formData.referredName,
        phone: formData.referredPhone,
        businessName: formData.referredBusiness,
        websiteType: "Referral - Package not selected yet",
        email: formData.referredEmail,
        projectDescription: details,
        source: "referral_form",
      }).catch((error) => {
      console.error("Referral save failed but continuing with Formspree:", error);
    });

    await formspreeSubmission.catch(()=>{});
    try{await sendHub({name:formData.referredName,phone:formData.referredPhone,email:formData.referredEmail,businessName:formData.referredBusiness,message:details,source:"Referral rewards"});setHubSent(true)}catch(e){setHubError(e instanceof Error?e.message:"Lead Hub delivery failed")}finally{setHubBusy(false)}
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Helmet>
        <title>Referral Rewards | Jay's Web Design Services</title>
        <meta name="description" content="Refer a new website or logo-design customer to Jay's Web Design Services and earn a Visa gift card after their qualifying package is paid in full." />
        <meta property="og:image" content="https://images.unsplash.com/photo-1521737711867-e3b97375f902?q=85&w=2400&auto=format&fit=crop" />
        <link rel="canonical" href="https://jayswebdesignservices.com/referral-rewards" />
      </Helmet>

      <section className="relative bg-black text-white pt-40 pb-24 md:pt-48 md:pb-32 text-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?q=85&w=2400&auto=format&fit=crop"
            alt="Business professionals participating in the Jay's Web Design referral rewards program"
            width={2400}
            height={1350}
            className="w-full h-full object-cover opacity-45"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/70 to-black" />
        </div>
        <div className="container mx-auto px-4 md:px-6 max-w-5xl relative z-10">
          <div className="w-20 h-20 mx-auto rounded-3xl bg-blue-600 flex items-center justify-center mb-7 shadow-xl shadow-blue-600/20">
            <Gift size={40} />
          </div>
          <span className="text-blue-500 font-bold tracking-widest uppercase text-sm">Share Jay's Web Design</span>
          <h1 className="text-4xl md:text-6xl font-extrabold mt-4">Refer a Business. Earn a Visa Gift Card.</h1>
          <p className="text-gray-300 text-lg md:text-xl max-w-3xl mx-auto mt-7 leading-relaxed">
            Refer yourself or introduce another customer to Jay's Web Design Services. When the qualifying website or logo package is paid in full, the corresponding Visa gift-card reward is issued.
          </p>
        </div>
      </section>

      <section className="py-20 md:py-24">
        <div className="container mx-auto px-4 md:px-6 max-w-7xl">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-blue-600 font-bold tracking-widest uppercase text-sm">Reward Amounts</span>
            <h2 className="text-3xl md:text-5xl font-extrabold text-black mt-3">Earn More When They Build More</h2>
            <p className="text-gray-600 text-lg mt-5">Website referral rewards remain the same whether the customer chooses the package with or without SEO.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {rewards.map((item) => (
              <div key={item.package} className="bg-white rounded-3xl border border-gray-100 shadow-lg p-7 hover:-translate-y-1 transition-transform">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-bold uppercase tracking-widest text-blue-600">Visa Gift Card</p>
                    <h3 className="text-xl font-bold text-black mt-2">{item.package}</h3>
                  </div>
                  <div className="bg-black text-white rounded-2xl px-4 py-3 text-2xl font-extrabold">${item.reward}</div>
                </div>
                <p className="text-gray-500 mt-5">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6 max-w-6xl">
          <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-10 items-start">
            <div className="bg-blue-600 text-white rounded-3xl p-8 md:p-10">
              <Users size={38} className="mb-6" />
              <h2 className="text-3xl font-extrabold">How It Works</h2>
              <ol className="mt-8 space-y-6">
                {[
                  "Submit the referral form with your information and the business owner's contact details.",
                  "Jay contacts the referred customer to discuss their website or logo project.",
                  "The customer selects a qualifying package and pays the project balance in full.",
                  "You receive the Visa gift card assigned to the purchased package.",
                ].map((step, index) => (
                  <li key={step} className="flex gap-4">
                    <span className="w-8 h-8 rounded-full bg-white text-blue-600 flex items-center justify-center flex-shrink-0 font-extrabold">{index + 1}</span>
                    <p className="text-blue-50 leading-relaxed">{step}</p>
                  </li>
                ))}
              </ol>
              <div className="mt-9 pt-7 border-t border-blue-400/40 space-y-3 text-sm text-blue-100">
                <p className="flex gap-2"><CheckCircle2 size={18} className="flex-shrink-0" /> The referral program is available to anyone.</p>
                <p className="flex gap-2"><CheckCircle2 size={18} className="flex-shrink-0" /> One reward is issued per completed website or logo-design referral.</p>
                <p className="flex gap-2"><CheckCircle2 size={18} className="flex-shrink-0" /> Refer as many customers as you like for unlimited earning potential.</p>
                <p className="flex gap-2"><CheckCircle2 size={18} className="flex-shrink-0" /> Reward is issued after the qualifying package is paid in full.</p>
                <p className="flex gap-2"><CheckCircle2 size={18} className="flex-shrink-0" /> Self-referrals are accepted.</p>
                <p className="flex gap-2"><CheckCircle2 size={18} className="flex-shrink-0" /> A referral reward may be split with another person upon request.</p>
              </div>
            </div>

            <div className="bg-gray-50 rounded-3xl border border-gray-100 p-8 md:p-10">
              <span className="text-blue-600 font-bold tracking-widest uppercase text-sm">Submit a Referral</span>
              <h2 className="text-3xl font-extrabold text-black mt-3 mb-3">Who can we help?</h2>
              <p className="text-gray-600 mb-8">Please confirm that the referred person has given permission for their contact information to be shared. For a self-referral, enter your own information in both sections.</p>

              {!hubSent ? (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <input type="hidden" name="submission_source" value="Referral Rewards Page" />
                  <div>
                    <h3 className="font-bold text-black mb-4">Your information</h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      <input required name="referrerName" placeholder="Your full name" value={formData.referrerName} onChange={(e) => setFormData({ ...formData, referrerName: e.target.value })} className="md:col-span-2 w-full bg-white border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-blue-500" />
                      <input required type="email" name="referrerEmail" placeholder="Your email" value={formData.referrerEmail} onChange={(e) => setFormData({ ...formData, referrerEmail: e.target.value })} className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-blue-500" />
                      <input required type="tel" name="referrerPhone" placeholder="Your phone" value={formData.referrerPhone} onChange={(e) => setFormData({ ...formData, referrerPhone: e.target.value })} className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-blue-500" />
                    </div>
                  </div>
                  <div className="pt-5 border-t border-gray-200">
                    <h3 className="font-bold text-black mb-4">Referred business information</h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      <input required name="referredName" placeholder="Contact's full name" value={formData.referredName} onChange={(e) => setFormData({ ...formData, referredName: e.target.value })} className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-blue-500" />
                      <input required name="referredBusiness" placeholder="Business name" value={formData.referredBusiness} onChange={(e) => setFormData({ ...formData, referredBusiness: e.target.value })} className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-blue-500" />
                      <input required type="tel" name="referredPhone" placeholder="Contact's phone" value={formData.referredPhone} onChange={(e) => setFormData({ ...formData, referredPhone: e.target.value })} className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-blue-500" />
                      <input type="email" name="referredEmail" placeholder="Contact's email (optional)" value={formData.referredEmail} onChange={(e) => setFormData({ ...formData, referredEmail: e.target.value })} className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-blue-500" />
                    </div>
                  </div>
                  <label className="flex gap-3 text-sm text-gray-600 cursor-pointer">
                    <input required type="checkbox" name="permissionConfirmed" value="Yes" className="mt-1 w-4 h-4 accent-blue-600" />
                    I confirm that this person has given permission to share their contact information with Jay's Web Design Services.
                  </label>
                  <div className="pt-5 border-t border-gray-200">
                    <label className="font-bold text-black block mb-3">How should the reward be issued?</label>
                    <select
                      name="rewardPreference"
                      value={formData.rewardPreference}
                      onChange={(e) => setFormData({ ...formData, rewardPreference: e.target.value })}
                      className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-blue-500"
                    >
                      <option value="Full reward to me">Full reward to me</option>
                      <option value="Split reward">Split the reward with another person</option>
                    </select>
                    {formData.rewardPreference === "Split reward" && (
                      <div className="grid md:grid-cols-2 gap-4 mt-4">
                        <input
                          required
                          name="splitWithName"
                          placeholder="Other recipient's name"
                          value={formData.splitWithName}
                          onChange={(e) => setFormData({ ...formData, splitWithName: e.target.value })}
                          className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-blue-500"
                        />
                        <input
                          required
                          name="splitWithContact"
                          placeholder="Other recipient's email or phone"
                          value={formData.splitWithContact}
                          onChange={(e) => setFormData({ ...formData, splitWithContact: e.target.value })}
                          className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-blue-500"
                        />
                      </div>
                    )}
                  </div>
                  <ValidationError prefix="Form" errors={state.errors} className="text-red-600 text-sm" />
                  <div ref={challenge}/>{hubError && <p role="alert" className="text-red-600 text-sm">{hubError}</p>}<button disabled={(state.submitting || hubBusy)} type="submit" className="w-full btn-primary btn-glow py-4 rounded-xl font-bold flex items-center justify-center gap-2">
                    {(state.submitting || hubBusy) ? <Loader2 className="animate-spin" /> : <><Send size={19} /> Submit Referral</>}
                  </button>
                </form>
              ) : (
                <div className="bg-green-50 border border-green-200 text-green-800 rounded-2xl p-7 flex gap-4">
                  <CheckCircle2 className="flex-shrink-0" size={28} />
                  <div>
                    <h3 className="text-xl font-bold">Referral received!</h3>
                    <p className="mt-2">Jay will review the referral and contact the business owner. Keep an eye on your email or phone for reward updates.</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
