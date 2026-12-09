export const serviceDetails: Record<string, {headline:string;intro:string;audience:string[];deliverables:string[];pricing:string;faqs:{q:string;a:string}[];links:string[]}> = {
  "affordable-website-design": {
    "headline": "Look professional before your customers ever call.",
    "intro": "A website is often the first place a potential customer checks after seeing your truck, business card or Facebook post. Give them one place to learn what you do, see your work and request a quote. We plan the site around your actual services rather than forcing your business into an oversized package.",
    "audience": [
      "New businesses without a website",
      "Established companies relying on Facebook or referrals",
      "Service businesses that need a clearer online presence"
    ],
    "deliverables": [
      "Responsive design: layouts built for phones, tablets and desktops.",
      "Page planning: home, about, services, contact and other pages selected to fit your package.",
      "Lead capture: clear phone, text and inquiry options based on how you handle customers.",
      "Launch preparation: review links, page content and agreed functionality before going live."
    ],
    "pricing": "One-page sites work well for a single offer. Three-page sites give you room for core information. Five-page sites can separate your services, story, work and contact details. Regular basic SEO options are $180, $350 and $500 respectively; hosting, domain renewal and custom features are separate.",
    "faqs": [
      {
        "q": "Do I need to provide all the content?",
        "a": "Bring your business details, service list, contact information and any original photos. We can discuss help with organizing and writing copy as part of your quote."
      },
      {
        "q": "Can you use my existing logo?",
        "a": "Yes, if you have suitable files. Our regular website estimator also offers free logo design if needed."
      },
      {
        "q": "How quickly can my site be ready?",
        "a": "A straightforward build may be ready in as little as 72 hours when content and approvals are available; complex projects take longer."
      }
    ],
    "links": [
      "portfolio",
      "industries",
      "blog/how-much-does-a-5-page-website-cost"
    ]
  },
  "website-redesign": {
    "headline": "Your business has grown. Has your website kept up?",
    "intro": "If your site looks outdated, is hard to use on a phone or no longer reflects your services, a redesign can make the customer journey clearer. We review the existing site before deciding what to keep. Useful pages, search traffic and working integrations deserve protection during a redesign.",
    "audience": [
      "Outdated websites",
      "Sites with confusing menus or weak calls to action",
      "Businesses adding services or changing their branding"
    ],
    "deliverables": [
      "Content audit: identify pages and information worth retaining.",
      "Mobile design: reorganize layouts, menus and buttons for smaller screens.",
      "Conversion review: simplify the path from service information to inquiry.",
      "Migration planning: preserve useful URLs or plan redirects when changes are necessary."
    ],
    "pricing": "Price depends on page count, platform, content changes, existing integrations and whether a rebuild is necessary. We scope those items before quoting.",
    "faqs": [
      {
        "q": "Will I lose my Google rankings?",
        "a": "No one can guarantee rankings. We can plan redirects, retain relevant content and review metadata to reduce avoidable migration risks."
      },
      {
        "q": "Can I keep my domain?",
        "a": "Usually yes, if you control it and the platform supports the planned setup."
      },
      {
        "q": "Do you need access to my old site?",
        "a": "Access may be needed to inventory content, integrations and settings. We discuss safe access arrangements before work."
      }
    ],
    "links": [
      "website-audit",
      "services/seo-services",
      "portfolio"
    ]
  },
  "website-repair": {
    "headline": "A broken website should not cost you another customer.",
    "intro": "A contact form that stops delivering, a menu that won't open or a layout that breaks on mobile can interrupt inquiries. We start by identifying the affected pages and reproducing the problem rather than recommending an unnecessary full rebuild.",
    "audience": [
      "Businesses with broken forms or links",
      "Sites with mobile layout problems",
      "Owners experiencing deployment or integration issues"
    ],
    "deliverables": [
      "Diagnosis: reproduce the issue and identify affected pages.",
      "Repair scope: agree on the specific defects and changes to make.",
      "Implementation: address the underlying issue where access and platform permit.",
      "Verification: retest affected features and explain remaining limitations."
    ],
    "pricing": "A small styling fix is different from a database or payment integration issue. We quote after reviewing symptoms, platform and access. Third-party fees or major rebuilds are separate.",
    "faqs": [
      {
        "q": "Can you fix a site another designer built?",
        "a": "We can assess supported platforms when you have authorized access."
      },
      {
        "q": "What information should I send?",
        "a": "Send the URL, screenshots, error messages and when the issue started. Never send passwords through a public form."
      },
      {
        "q": "Can you fix everything in one visit?",
        "a": "Some defects require deeper investigation or third-party support. We confirm scope and realistic timing after diagnosis."
      }
    ],
    "links": [
      "website-audit",
      "services/website-maintenance",
      "contact"
    ]
  },
  "website-maintenance": {
    "headline": "Keep your website working while you run your business.",
    "intro": "Business hours change, service offerings evolve and software needs attention. A maintenance plan gives you a defined way to request updates without starting a new project every time. The right plan depends on your platform and the amount of ongoing work you need.",
    "audience": [
      "Owners who need regular content changes",
      "Businesses without an in-house webmaster",
      "Sites with forms or integrations that need periodic checks"
    ],
    "deliverables": [
      "Content support: agreed edits to contact details, services and existing pages.",
      "Functionality review: check important links and inquiry paths within scope.",
      "Platform care: applicable updates and compatibility review for supported systems.",
      "Support coordination: identify issues that need a separate repair or development quote."
    ],
    "pricing": "The existing estimator lists optional maintenance at $60 per month. Confirm the included time, update frequency, response expectations and exclusions before signing up. Hosting, premium subscriptions and major new features may be separate.",
    "faqs": [
      {
        "q": "Is maintenance the same as hosting?",
        "a": "No. Hosting keeps the site available; maintenance covers agreed ongoing work."
      },
      {
        "q": "Does maintenance include new pages?",
        "a": "That depends on your plan. Larger additions or redesigns may need a separate quote."
      },
      {
        "q": "Do all websites need software updates?",
        "a": "Not all platforms work the same way. We review the actual setup and agree on appropriate tasks."
      }
    ],
    "links": [
      "services/website-hosting",
      "services/website-repair",
      "contact"
    ]
  },
  "website-hosting": {
    "headline": "Keep your business online with a clear hosting plan.",
    "intro": "Hosting is the infrastructure that makes your website available to visitors. A good setup also accounts for domain settings, HTTPS and deployment. We help you understand the difference between recurring hosting costs and one-time website design charges.",
    "audience": [
      "New website owners",
      "Businesses moving from an existing host",
      "Owners who want straightforward recurring costs"
    ],
    "deliverables": [
      "Hosting configuration: choose a setup appropriate for the website.",
      "Domain connection: configure records with authorized access.",
      "HTTPS: configure secure connections where supported by the platform.",
      "Deployment coordination: publish the site and check that the intended domain loads."
    ],
    "pricing": "The December 2026 five-page promotion advertises hosting at $25/month through the offer ending December 12. Confirm current rates, renewal terms, backups, bandwidth and support in your quote. Domain registration and business email may be separate.",
    "faqs": [
      {
        "q": "Is a domain the same as hosting?",
        "a": "No. A domain is your address; hosting is where the website runs."
      },
      {
        "q": "Can I use a domain I already own?",
        "a": "Usually yes. We can discuss domain access and DNS changes."
      },
      {
        "q": "Is business email included?",
        "a": "Not automatically. Email hosting is a separate service unless explicitly included in the agreement."
      }
    ],
    "links": [
      "services/website-maintenance",
      "blog/monthly-website-hosting-cost",
      "contact"
    ]
  },
  "seo-services": {
    "headline": "Get found by people searching for the services you actually sell.",
    "intro": "Search engine optimization starts with understanding what customers search for and whether your pages answer those needs. We look at site structure, useful content and technical accessibility rather than stuffing every page with the same keywords. Search visibility is a long-term process, not a guaranteed number of leads.",
    "audience": [
      "Local service businesses",
      "Companies with pages that receive impressions but few clicks",
      "New websites that need a search-friendly foundation"
    ],
    "deliverables": [
      "Search intent: identify relevant customer questions and service terms.",
      "On-page work: improve headings, titles, descriptions and useful copy.",
      "Technical review: examine crawlability, canonical URLs, sitemaps and mobile issues within scope.",
      "Measurement: use Search Console data to track impressions, clicks and page performance."
    ],
    "pricing": "The regular estimator includes basic SEO options in design packages: one page $180, three pages $350 and five pages $500. Standalone or ongoing SEO requires a separate scope based on competition, page count and existing issues.",
    "faqs": [
      {
        "q": "How long does SEO take?",
        "a": "Crawling and ranking changes vary; meaningful progress often takes weeks or months. No fixed timeline is guaranteed."
      },
      {
        "q": "Can you guarantee number one on Google?",
        "a": "No. Search engines control rankings and competitors also change."
      },
      {
        "q": "Should I create a page for every city?",
        "a": "Only when the page genuinely helps users in a real service area. Near-identical pages created primarily for rankings can be counterproductive."
      }
    ],
    "links": [
      "services/aeo-services",
      "services/geo-services",
      "website-audit"
    ]
  },
  "aeo-services": {
    "headline": "Answer the questions customers ask before they hire.",
    "intro": "Answer engine optimization (AEO) focuses on clear, useful answers that people and search systems can understand. A contractor might need answers about pricing, project timelines and service coverage; a salon might need booking and treatment information. Start with actual customer questions, not fabricated search demand.",
    "audience": [
      "Businesses receiving repeat customer questions",
      "Service websites with vague information",
      "Companies building useful pricing and FAQ resources"
    ],
    "deliverables": [
      "Question research: collect real sales and support questions.",
      "Answer writing: lead with a direct answer, followed by useful details and limitations.",
      "Page organization: use descriptive headings and link to related services.",
      "Structured information: add relevant markup when it accurately represents visible content."
    ],
    "pricing": "AEO is custom quoted according to the number of pages, research needed and technical changes. We agree on topics and deliverables before work starts.",
    "faqs": [
      {
        "q": "Is AEO different from SEO?",
        "a": "They overlap. SEO supports search discovery; AEO emphasizes direct, useful answers."
      },
      {
        "q": "Does FAQ schema guarantee rich results?",
        "a": "No. Eligibility and display depend on the search engine and its policies."
      },
      {
        "q": "What questions should my site answer?",
        "a": "Start with pricing, service scope, preparation, timelines and how to request help."
      }
    ],
    "links": [
      "services/seo-services",
      "services/geo-services",
      "blog"
    ]
  },
  "geo-services": {
    "headline": "Make your business information easier to understand and verify.",
    "intro": "Generative engine optimization (GEO) focuses on the accessibility and reliability of information that AI-powered search systems may use. Clear service explanations, original project examples and consistent business details are more useful than artificial mentions or unsupported claims.",
    "audience": [
      "Businesses seeking visibility in AI search",
      "Companies with scattered or inconsistent information",
      "Businesses with genuine expertise and project examples to share"
    ],
    "deliverables": [
      "Business information: review names, contact details and service descriptions for consistency.",
      "Original content: develop useful explanations and real project evidence.",
      "Accessibility: review whether important pages can be crawled and understood.",
      "Source clarity: use accurate references and clearly distinguish facts from promotional claims."
    ],
    "pricing": "GEO projects are custom quoted after reviewing current content, crawlability and the available evidence. No fixed AI placement or citation package is promised.",
    "faqs": [
      {
        "q": "Can you guarantee ChatGPT will recommend my business?",
        "a": "No. AI services decide which sources to use and may not cite your website."
      },
      {
        "q": "Do I need a special AI file?",
        "a": "There is no universal file that guarantees inclusion. Accessible, accurate content is a better foundation."
      },
      {
        "q": "What is the difference between GEO and AEO?",
        "a": "AEO focuses on direct answers; GEO focuses on reliable information that may be surfaced in generative search. Both overlap with SEO."
      }
    ],
    "links": [
      "services/seo-services",
      "services/aeo-services",
      "portfolio"
    ]
  },
  "ecommerce-development": {
    "headline": "Make it easy for shoppers to find, choose and buy your products.",
    "intro": "An online store needs more than an attractive homepage. Product information, variants, checkout, fulfillment and mobile navigation all affect the shopping experience. We plan the store around the products you sell and how orders will be processed.",
    "audience": [
      "Retail businesses selling online",
      "Creators launching merchandise",
      "Businesses moving a product catalog to a new storefront"
    ],
    "deliverables": [
      "Catalog setup: organize products, categories, photos and agreed variants.",
      "Storefront design: make product discovery and details accessible on mobile.",
      "Checkout integration: connect the agreed payment or hosted checkout flow.",
      "Order planning: review shipping, taxes, fulfillment and notifications with the owner."
    ],
    "pricing": "The regular estimator lists $800 for an online store with up to 100 products. Confirm product entry, integrations, platform fees, payment processing, shipping setup and ongoing support in the quote.",
    "faqs": [
      {
        "q": "Can I use a third-party checkout?",
        "a": "Yes, when the selected platform supports it. We review the integration requirements."
      },
      {
        "q": "Who supplies the product photos and descriptions?",
        "a": "Usually the business supplies accurate product information and approved imagery; extra content work can be scoped."
      },
      {
        "q": "Are transaction fees included?",
        "a": "No, unless explicitly agreed. Payment processors and platforms may charge their own fees."
      }
    ],
    "links": [
      "portfolio",
      "services/website-hosting",
      "contact"
    ]
  },
  "landing-page-design": {
    "headline": "Give every ad click a clear next step.",
    "intro": "A landing page is built around one offer or campaign. Instead of sending visitors to a homepage with many choices, it can present a relevant benefit, proof and a focused call to action. This is useful for seasonal promotions, specific services and paid advertising.",
    "audience": [
      "Businesses running Facebook or Google ads",
      "Contractors promoting one service",
      "Owners launching a limited-time offer"
    ],
    "deliverables": [
      "Offer planning: match the headline and message to the campaign.",
      "Mobile layout: make the key benefit and contact action easy to see.",
      "Lead capture: design a short form suited to the requested action.",
      "Measurement planning: agree on successful submission events and campaign attribution."
    ],
    "pricing": "One-page website pricing starts at $150 without SEO or $180 with basic SEO. Copywriting requirements, tracking integrations and complex form workflows may affect the final quote.",
    "faqs": [
      {
        "q": "Do I need a full website first?",
        "a": "Not necessarily. A landing page can stand alone or be added to an existing site."
      },
      {
        "q": "Can you track leads from my ads?",
        "a": "We can discuss analytics and conversion events; tracking must be configured and tested on the actual campaign."
      },
      {
        "q": "Will a landing page guarantee sales?",
        "a": "No. Results also depend on the offer, traffic quality, price and follow-up."
      }
    ],
    "links": [
      "services/affordable-website-design",
      "website-audit",
      "contact"
    ]
  },
  "custom-crm-development": {
    "headline": "Stop losing leads between texts, spreadsheets and paperwork.",
    "intro": "A customer relationship management system can bring customer records, estimates and job status into one workflow. Rather than building features you do not need, we start by mapping how your team receives inquiries, follows up, quotes work and handles completed jobs.",
    "audience": [
      "Contractors managing estimates and job records",
      "Service teams using disconnected spreadsheets",
      "Businesses that need different staff permissions"
    ],
    "deliverables": [
      "Workflow discovery: document the steps from new lead to completed job.",
      "Records: plan customer, contact, lead and job information.",
      "Sales tools: scope pipeline stages, estimate creation and follow-up workflows.",
      "Access and reporting: define roles, permissions, exports and data handling requirements."
    ],
    "pricing": "Custom CRM pricing depends on features, users, integrations, migration and ongoing infrastructure. We establish the required workflows and acceptance criteria before quoting development.",
    "faqs": [
      {
        "q": "Can each salesperson have separate access?",
        "a": "Role-based access can be scoped; the required permissions and data isolation must be designed and tested."
      },
      {
        "q": "Can estimates and PDFs be included?",
        "a": "Yes, when included in the project scope. We discuss templates, calculations and delivery requirements."
      },
      {
        "q": "Can I move my current spreadsheet data?",
        "a": "Possibly. We review data format, quality and migration requirements before committing."
      }
    ],
    "links": [
      "portfolio",
      "services/website-maintenance",
      "contact"
    ]
  },
  "logo-design": {
    "headline": "Give your business a brand customers can recognize.",
    "intro": "Your logo needs to work on a phone screen, a business card and other marketing materials. A good design starts with understanding your business name, audience and preferred style. We discuss where the logo will be used so the final deliverables fit your needs.",
    "audience": [
      "New businesses creating their first identity",
      "Companies replacing an outdated logo",
      "Owners who need a consistent look across marketing materials"
    ],
    "deliverables": [
      "Brand discovery: gather your business name, audience and style preferences.",
      "Concept development: explore agreed visual directions.",
      "Color and typography: select a cohesive look appropriate to your business.",
      "File delivery: agree on required formats, sizes and revision scope before work."
    ],
    "pricing": "Standalone logo design is $150 in the regular estimator. Website packages offer free logo design if needed. Confirm revision limits, vector files and additional brand materials in the written quote.",
    "faqs": [
      {
        "q": "Can I request a transparent background?",
        "a": "Yes, discuss the required file formats and uses before the project begins."
      },
      {
        "q": "Can I use the logo on shirts and signs?",
        "a": "Tell us about print and merchandise needs so appropriate formats can be agreed."
      },
      {
        "q": "Is a full brand guide included?",
        "a": "Not automatically. Additional brand guidelines or print materials can be separately scoped."
      }
    ],
    "links": [
      "services/affordable-website-design",
      "portfolio",
      "contact"
    ]
  }
};
