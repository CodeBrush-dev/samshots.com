// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.samshots.com",
    googleSiteVerification: ""
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.samshots.com/","title_tag":"DMV Wedding Photography & Videography | Samshots","meta_description":"Wedding Photography Washington DC and DMV Wedding Photography by award-winning wedding photographers DC. Photo & video for engagements, weddings and more."},{"page_url":"https://www.samshots.com/copy-of-portfolio","title_tag":"Wedding Photography Washington DC Experts | Samshots","meta_description":"Wedding Photography Washington DC and Wedding Photographers DC capturing timeless images across DC, Maryland and Virginia. Editorial, artistic wedding photos."},{"page_url":"https://www.samshots.com/wedding-photographer","title_tag":"Wedding Photographers DC & DMV Wedding Photography | Samshots","meta_description":"Wedding Photographers DC offering stylish DMV Wedding Photography across Washington DC, Maryland and Virginia. Sharp, refined images of your special day."},{"page_url":"https://www.samshots.com/cinematography","title_tag":"Wedding Videography Maryland & Cinematography VA | Samshots","meta_description":"Wedding Videography Maryland team creating cinematic wedding films. Story-driven Wedding Cinematography VA and DMV for unforgettable wedding day memories."},{"page_url":"https://www.samshots.com/engagement-photography","title_tag":"Engagement Sessions DC & DMV Wedding Photography | Samshots","meta_description":"Engagement Sessions DC with creative photo & video across Washington DC, Maryland and Northern Virginia. Capture your love story before the wedding day."},{"page_url":"https://www.samshots.com/studio-collections","title_tag":"Rockville MD Wedding Photos & Portrait Studio | Samshots","meta_description":"Rockville MD Wedding Photos, headshots, family portraits and branding sessions in DC, VA and MD. Professional studio photography in the Greater DC area."},{"page_url":"https://www.samshots.com/maternity-photography","title_tag":"Maternity Photography Virginia & DC Area | Samshots","meta_description":"Maternity Photography Virginia and Greater DC area sessions. Artistic maternity portraits in studio or on-location across DC, MD and VA."},{"page_url":"https://www.samshots.com/photographer-bio","title_tag":"Wedding Photographers DC & Rockville MD Photos | Samshots","meta_description":"Award-winning wedding photographers DC with over 20 years of experience. Published editorial work and Rockville MD Wedding Photos for timeless memories."},{"page_url":"https://www.samshots.com/contact","title_tag":"Contact Wedding Photographers DC & DMV Team | Samshots","meta_description":"Contact Wedding Photographers DC for DMV Wedding Photography, videography and Rockville MD Wedding Photos. Schedule your complimentary consultation today."}],"keywords":["Wedding Photography Washington DC","Engagement Sessions DC","Maternity Photography Virginia","Wedding Videography Maryland","Wedding Photographers DC","Wedding Cinematography VA","Rockville MD Wedding Photos","DMV Wedding Photography"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": "https://www.samshots.com/#professionalservice",
  "name": "Samshots Photo & Video",
  "url": "https://www.samshots.com/",
  "description": "Samshots Photo & Video is a team of award-winning wedding photographers, videographers and professional editors serving Washington DC, Maryland and Virginia. They specialize in wedding photography, wedding cinematography, engagement sessions, studio headshots, family portraits, branding, and maternity photography.",
  "image": [
    "https://static.wixstatic.com/media/7ca6c0_f0382904cc7d4450942a79293f7ae5e1%7Emv2.png/v1/fill/w_192%2Ch_192%2Clg_1%2Cusm_0.66_1.00_0.01/7ca6c0_f0382904cc7d4450942a79293f7ae5e1%7Emv2.png",
    "https://static.wixstatic.com/media/7ca6c0_123ee3a929c64a93b2aa7d94d4b783ab~mv2.jpg/v1/fit/w_480,h_720,q_90,enc_avif,quality_auto/7ca6c0_123ee3a929c64a93b2aa7d94d4b783ab~mv2.jpg",
    "https://static.wixstatic.com/media/7ca6c0_5d53ebcb63494b50a6b3751764572d89~mv2.jpg/v1/fit/w_960,h_642,q_90,enc_avif,quality_auto/7ca6c0_5d53ebcb63494b50a6b3751764572d89~mv2.jpg"
  ],
  "logo": "https://static.wixstatic.com/media/7ca6c0_f0382904cc7d4450942a79293f7ae5e1%7Emv2.png/v1/fill/w_180%2Ch_180%2Clg_1%2Cusm_0.66_1.00_0.01/7ca6c0_f0382904cc7d4450942a79293f7ae5e1%7Emv2.png",
  "telephone": "+1-240-988-4450",
  "email": "Info@Samshots.com",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "152 Rollins Ave Suite 200 Studio 200",
    "addressLocality": "Rockville",
    "addressRegion": "MD",
    "postalCode": "20852",
    "addressCountry": "US"
  },
  "areaServed": [
    {
      "@type": "AdministrativeArea",
      "name": "Washington DC"
    },
    {
      "@type": "AdministrativeArea",
      "name": "Maryland"
    },
    {
      "@type": "AdministrativeArea",
      "name": "Virginia"
    }
  ],
  "sameAs": [
    "https://www.instagram.com/samshotsphotovideo/",
    "https://vimeo.com/",
    "https://www.facebook.com/",
    "https://www.yelp.com/",
    "https://www.youtube.com/"
  ],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Samshots Photography & Videography Services",
    "itemListElement": [
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Wedding Photography",
          "description": "Wedding photography in Washington DC, Maryland and Virginia, capturing every moment of your big day with a sharp, refined, editorial style."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Wedding Cinematography",
          "description": "Professional, cinematic wedding videography and story-driven wedding films for couples in the greater DC area."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Engagement Sessions",
          "description": "Engagement photography and videography sessions in Washington DC, Maryland and Northern Virginia."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Studio Collection",
          "description": "Professional studio photography including headshots, family portraits and branding sessions."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Maternity Photography",
          "description": "Maternity photography sessions in the greater DC area."
        }
      }
    ]
  },
  "contactPoint": {
    "@type": "ContactPoint",
    "contactType": "Customer Service",
    "telephone": "+1-240-988-4450",
    "email": "Info@Samshots.com",
    "areaServed": [
      "Washington DC",
      "Maryland",
      "Virginia"
    ],
    "availableLanguage": [
      "en"
    ]
  }
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
