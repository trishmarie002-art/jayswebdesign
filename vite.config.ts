import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { texasCities } from './src/data/texasCities';
import { stateAreas } from './src/data/stateAreas';
import { nationwideWebDesign } from './src/data/nationwideWebDesign';
import { servicePages } from './src/data/servicePages';
import { promoTitle, locationDescription, serviceDescription, serviceListDescription, serviceAreasDescription, texasCitiesDescription, industryDescription } from './src/data/promoTitles';
import { industryPages } from './src/data/industryPages';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), {
      name: 'location-canonical-html',
      apply: 'build',
      closeBundle() {
        const dist = path.resolve(__dirname, 'dist');
        const template = readFileSync(path.join(dist, 'index.html'), 'utf8');
        const origin = 'https://jayswebdesignservices.com';
        const escape = (value: string) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
        const pages = new Map<string, {title:string;description:string}>();
        for (const a of stateAreas) pages.set(a.slug, {title:promoTitle('Cheap & Affordable Web Design in '+a.state), description:locationDescription(a.state)});
        for (const city of texasCities) {
          const label = city.name === 'Reno' ? city.name+' ('+city.county+' County)' : city.name;
          pages.set(city.slug,{title:promoTitle('Cheap & Affordable Web Design in '+label+' TX'),description:locationDescription(label+', TX')});
        }
        pages.set(nationwideWebDesign.slug, {title:nationwideWebDesign.title, description:nationwideWebDesign.description});
        pages.set('service-areas', {title:promoTitle('Web Design Service Areas'), description:serviceAreasDescription});
        pages.set('texas-cities', {title:promoTitle('Texas City Web Design Service Areas'), description:texasCitiesDescription});
        pages.set('services', {title:promoTitle('Website Design Services'), description:serviceListDescription});
        for (const item of servicePages) pages.set('services/'+item.slug, {title:promoTitle(item.keyword), description:serviceDescription(item.keyword)});
        pages.set('industries', {title:"Web Design for Service Businesses & Contractors | Jay's Web Design Services", description:industryDescription('service businesses and contractors')});
        for (const item of industryPages) pages.set('industries/'+item.slug, {title:"Website Design for "+item.name+" | Jay's Web Design Services", description:industryDescription(item.name)});
        const dir=path.join(dist,'location-html');
        mkdirSync(dir,{recursive:true});
        for (const [slug,meta] of pages) {
          if (!/^[a-z0-9-]+(?:\/[a-z0-9-]+)?$/.test(slug)) throw new Error('Invalid SEO page slug: '+slug);
          const canonical=origin+'/'+slug;
          const html=template.replace(/<title>[\s\S]*?<\/title>/i,()=>'<title>'+escape(meta.title)+'</title>')
            .replace(/<meta\s+(?:name|property)="(?:description|og:description|twitter:description)"\s+content="[^"]*"\s*\/?>/gi,tag=>tag.replace(/content="[^"]*"/i,()=> 'content="'+escape(meta.description)+'"'))
            .replace(/<meta\s+(?:name|property)="(?:og:title|twitter:title)"\s+content="[^"]*"\s*\/?>/gi,tag=>tag.replace(/content="[^"]*"/i,()=> 'content="'+escape(meta.title)+'"'))
            .replace(/<meta\s+(?:name|property)="(?:og:url|twitter:url)"\s+content="[^"]*"\s*\/?>/gi,tag=>tag.replace(/content="[^"]*"/i,()=> 'content="'+canonical+'"'))
            .replace(/<link\s+rel="canonical"[^>]*>/gi,'')
            .replace('</head>', '<link id="initial-location-canonical" rel="canonical" href="'+canonical+'" />\n</head>');
          writeFileSync(path.join(dir,slug.replace('/','--')+'.html'),html);
        }
        console.log('Generated canonical HTML for '+pages.size+' location and service pages.');
      }
    }],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
    },
  };
});
