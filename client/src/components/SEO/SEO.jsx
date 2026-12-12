// import { useEffect } from "react";

// const SITE_URL = "https://thesmilemax.vercel.app";

// const DEFAULT_IMAGE = `${SITE_URL}/images/hero-dental.jpg`;

// const SEO = ({
//   title,
//   description,
//   path = "/",
//   image = DEFAULT_IMAGE,
// }) => {
//   useEffect(() => {
//     const canonicalUrl = `${SITE_URL}${path}`;

//     const setMeta = (name, content, attribute = "name") => {
//       let meta = document.head.querySelector(
//         `meta[${attribute}="${name}"]`
//       );

//       if (!meta) {
//         meta = document.createElement("meta");
//         meta.setAttribute(attribute, name);
//         document.head.appendChild(meta);
//       }

//       meta.setAttribute("content", content);
//     };

//     /* --------------------------------
//        BASIC SEO
//     -------------------------------- */

//     document.title = title;

//     setMeta("description", description);

//     setMeta(
//       "robots",
//       "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
//     );

//     /* --------------------------------
//        CANONICAL
//     -------------------------------- */

//     let canonical = document.head.querySelector(
//       'link[rel="canonical"]'
//     );

//     if (!canonical) {
//       canonical = document.createElement("link");
//       canonical.setAttribute("rel", "canonical");
//       document.head.appendChild(canonical);
//     }

//     canonical.setAttribute("href", canonicalUrl);

//     /* --------------------------------
//        OPEN GRAPH
//     -------------------------------- */

//     setMeta("og:type", "website", "property");
//     setMeta("og:title", title, "property");
//     setMeta("og:description", description, "property");
//     setMeta("og:url", canonicalUrl, "property");
//     setMeta(
//       "og:site_name",
//       "The SmileMax Dental Clinic",
//       "property"
//     );
//     setMeta("og:image", image, "property");
//     setMeta("og:image:alt", title, "property");
//   }, [title, description, path, image]);

//   return null;
// };

// export default SEO;




// import { useEffect } from "react";

// const SITE_URL = "https://www.thesmilemax.com";

// const DEFAULT_IMAGE = `${SITE_URL}/images/hero-dental.jpg`;

// const SEO = ({
//   title = "Best Dental Clinic in Muzaffarpur | The SmileMax Dental Clinic",
//   description = "Looking for a trusted dentist in Muzaffarpur? Visit The SmileMax Dental Clinic in Juran Chhapra for dental check-ups, root canal treatment, dental implants, braces and teeth whitening.",
//   path = "/",
//   image = DEFAULT_IMAGE,
// }) => {
//   useEffect(() => {
//     const normalizedPath = path.startsWith("/")
//       ? path
//       : `/${path}`;

//     const canonicalUrl = `${SITE_URL}${normalizedPath}`;

//     const setMeta = (key, content, attribute = "name") => {
//       if (!content) return;

//       let meta = document.head.querySelector(
//         `meta[${attribute}="${key}"]`
//       );

//       if (!meta) {
//         meta = document.createElement("meta");
//         meta.setAttribute(attribute, key);
//         document.head.appendChild(meta);
//       }

//       meta.setAttribute("content", content);
//     };

//     // Basic SEO
//     document.title = title;

//     setMeta("description", description);

//     setMeta(
//       "robots",
//       "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
//     );

//     // Canonical URL
//     let canonical = document.head.querySelector(
//       'link[rel="canonical"]'
//     );

//     if (!canonical) {
//       canonical = document.createElement("link");
//       canonical.setAttribute("rel", "canonical");
//       document.head.appendChild(canonical);
//     }

//     canonical.setAttribute("href", canonicalUrl);

//     // Open Graph
//     setMeta("og:type", "website", "property");
//     setMeta("og:title", title, "property");
//     setMeta("og:description", description, "property");
//     setMeta("og:url", canonicalUrl, "property");
//     setMeta(
//       "og:site_name",
//       "The SmileMax Dental Clinic",
//       "property"
//     );
//     setMeta("og:image", image, "property");
//     setMeta("og:image:alt", title, "property");
//     setMeta("og:locale", "en_IN", "property");

//     // Twitter / X
//     setMeta("twitter:card", "summary_large_image");
//     setMeta("twitter:title", title);
//     setMeta("twitter:description", description);
//     setMeta("twitter:image", image);

//   }, [title, description, path, image]);

//   return null;
// };

// export default SEO;


import { useEffect } from "react";

const SITE_URL = "https://www.thesmilemax.com";
const DEFAULT_IMAGE = `${SITE_URL}/images/hero-dental.jpg`;

const SEO = ({
  title = "Best Dental Clinic in Muzaffarpur | The SmileMax",
  description = "Visit The SmileMax Dental Clinic in Juran Chhapra, Muzaffarpur for dental check-ups, root canal treatment, dental implants, braces and teeth whitening.",
  path = "/",
  image = DEFAULT_IMAGE,
}) => {
  useEffect(() => {
    const normalizedPath = path.startsWith("/")
      ? path
      : `/${path}`;

    const canonicalUrl = `${SITE_URL}${normalizedPath}`;

    const setMeta = (key, content, attribute = "name") => {
      if (!content) return;

      let meta = document.head.querySelector(
        `meta[${attribute}="${key}"]`
      );

      if (!meta) {
        meta = document.createElement("meta");
        meta.setAttribute(attribute, key);
        document.head.appendChild(meta);
      }

      meta.setAttribute("content", content);
    };

    document.title = title;

    setMeta("description", description);
    setMeta(
      "robots",
      "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
    );

    let canonical = document.head.querySelector(
      'link[rel="canonical"]'
    );

    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }

    canonical.setAttribute("href", canonicalUrl);

    setMeta("og:type", "website", "property");
    setMeta("og:title", title, "property");
    setMeta("og:description", description, "property");
    setMeta("og:url", canonicalUrl, "property");
    setMeta("og:site_name", "The SmileMax Dental Clinic", "property");
    setMeta("og:image", image, "property");
    setMeta("og:image:alt", title, "property");
    setMeta("og:locale", "en_IN", "property");

    setMeta("twitter:card", "summary_large_image");
    setMeta("twitter:title", title);
    setMeta("twitter:description", description);
    setMeta("twitter:image", image);
  }, [title, description, path, image]);

  return null;
};

export default SEO;
