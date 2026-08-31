import { Injectable } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

const SITE_URL = 'https://eagles-international-dortmund.vercel.app';
const SITE_NAME = 'Eagles Church Dortmund';
const DEFAULT_IMAGE = `${SITE_URL}/eagles_icon.jpg`;

@Injectable({
  providedIn: 'root'
})
export class SeoServiceService {

  constructor(private title: Title, private meta: Meta) {}

  setMeta(
    titlePage: string,
    description: string,
    schemas?: any | any[],
    canonicalUrl?: string,
    imageUrl?: string
  ) {
    this.title.setTitle(titlePage);
    this.meta.updateTag({ name: 'description', content: description || '' });

    // Open Graph
    this.meta.updateTag({ property: 'og:title', content: titlePage });
    this.meta.updateTag({ property: 'og:description', content: description || '' });
    this.meta.updateTag({ property: 'og:type', content: 'website' });
    this.meta.updateTag({ property: 'og:site_name', content: SITE_NAME });
    this.meta.updateTag({ property: 'og:image', content: imageUrl || DEFAULT_IMAGE });
    if (canonicalUrl) {
      this.meta.updateTag({ property: 'og:url', content: canonicalUrl });
    }

    // Twitter Card
    this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    this.meta.updateTag({ name: 'twitter:title', content: titlePage });
    this.meta.updateTag({ name: 'twitter:description', content: description || '' });
    this.meta.updateTag({ name: 'twitter:image', content: imageUrl || DEFAULT_IMAGE });

    // Canonical
    if (canonicalUrl) {
      const oldCanon = document.querySelectorAll('link[rel="canonical"]');
      oldCanon.forEach(n => n.remove());
      const link = document.createElement('link');
      link.setAttribute('rel', 'canonical');
      link.setAttribute('href', canonicalUrl);
      document.head.appendChild(link);
    }

    // JSON-LD
    const oldScripts = Array.from(document.querySelectorAll('script[data-dynamic-schema]'));
    oldScripts.forEach(s => s.remove());

    if (schemas) {
      const arr = Array.isArray(schemas) ? schemas : [schemas];
      arr.forEach(schemaObj => {
        const script = document.createElement('script');
        script.type = 'application/ld+json';
        script.setAttribute('data-dynamic-schema', 'true');
        script.text = JSON.stringify(schemaObj);
        document.head.appendChild(script);
      });
    }
  }
}
