import type { Metadata } from "next";
export function publicPageMetadata(path: string, title: string, description: string, image = "/social/site-card"): Metadata {
 const url = new URL(path, "https://www.eai.engineering").href;
 return {title,description,alternates:{canonical:url},openGraph:{title,description,url,type:"website",siteName:"eAI",images:[{url:image,alt:title}]},twitter:{card:"summary_large_image",title,description,images:[image]}};
}

/** Keep browser-local work out of search previews and public link unfurls. */
export function privatePageMetadata(title: string, description: string): Metadata {
 return {title,description,robots:{index:false,follow:false,noarchive:true},referrer:"no-referrer"};
}
