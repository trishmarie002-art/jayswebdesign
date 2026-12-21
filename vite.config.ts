import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { texasCities } from './src/data/texasCities';
import { stateAreas } from './src/data/stateAreas';
import { nationwideWebDesign } from './src/data/nationwideWebDesign';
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
        for (const a of stateAreas) pages.set(a.slug, {title:'Cheap & Affordable Web Design in '+a.state, description:'Need a professional website? Get affordable, mobile-friendly web design for your '+a.state+' business. Request your free quote today. Call or text 830-290-5856.'});
        for (const city of texasCities) {
          const label = city.name === 'Reno' ? city.name+' ('+city.county+' County)' : city.name;
          pages.set(city.slug,{title:'Cheap & Affordable Web Design in '+label+' TX',description:'Need a professional website? Get affordable, mobile-friendly web design for your '+label+', Texas business. Request your free quote today. Call or text 830-290-5856.'});
        }
        pages.set(nationwideWebDesign.slug, {title:nationwideWebDesign.title, description:nationwideWebDesign.description});
        const dir=path.join(dist,'location-html');
        mkdirSync(dir,{recursive:true});
        for (const [slug,meta] of pages) {
          if (slug !== nationwideWebDesign.slug && !/^affordable-web-design-in-[a-z0-9-]+$/.test(slug)) throw new Error('Invalid location slug: '+slug);
          const canonical=origin+'/'+slug;
          const html=template.replace(/<title>[\s\S]*?<\/title>/i,()=>'<title>'+escape(meta.title)+'</title>')
            .replace(/<meta\s+(?:name|property)="(?:description|og:description|twitter:description)"\s+content="[^"]*"\s*\/?>/gi,tag=>tag.replace(/content="[^"]*"/i,()=> 'content="'+escape(meta.description)+'"'))
            .replace(/<meta\s+(?:name|property)="(?:og:title|twitter:title)"\s+content="[^"]*"\s*\/?>/gi,tag=>tag.replace(/content="[^"]*"/i,()=> 'content="'+escape(meta.title)+'"'))
            .replace(/<meta\s+(?:name|property)="(?:og:url|twitter:url)"\s+content="[^"]*"\s*\/?>/gi,tag=>tag.replace(/content="[^"]*"/i,()=> 'content="'+canonical+'"'))
            .replace(/<link\s+rel="canonical"[^>]*>/gi,'')
            .replace('</head>', '<link id="initial-location-canonical" rel="canonical" href="'+canonical+'" />\n</head>');
          writeFileSync(path.join(dir,slug+'.html'),html);
        }
        console.log('Generated canonical HTML for '+pages.size+' location pages.');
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
