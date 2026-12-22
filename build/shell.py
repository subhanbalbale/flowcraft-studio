"""Render the FlowCraft Studio site from build/pages/ into the repo root.

    python build/shell.py && npm run build

Each source page starts with one meta comment:

    <!--meta {"file": "about.html", "title": "...", "description": "...", ...} -->

followed by the inner HTML of <main>. This script wraps it in the shared head,
header, closing CTA, footer and script, fills the {{TOKENS}} below, and builds
one JSON-LD @graph per page. The FAQPage node is generated from the visible
<details class="faq"> blocks, so the schema can never drift from the page.

Change SITE_ORIGIN once on launch day and every canonical, og:url, JSON-LD @id,
sitemap, robots and llms file follows.
"""
import html
import io
import json
import os
import re
import sys

# ---------------------------------------------------------------- constants
SITE_ORIGIN = "https://flowcraftstudio.netlify.app"   # launch day: https://flowcraftstudio.in
STARSCANNER_ORIGIN = "https://starscanner.flowcraftstudio.in"
STARSCANNER_LIVE = False      # True once the DNS resolves; until then no outbound link
MYSITEMAKER = "https://mysitemaker.in"
MSM_PRICE = 3999              # current offer shown on this site (Subhan, 22 Dec 2026)
MSM_REGULAR = 4999            # mysitemaker.in lib/payments.ts PRICE_PAISE
SSRS_MONTH = 2000             # Star Scanner src/lib/pricing.ts PRICE_INR
SSRS_PLANS = [(1, 2000), (3, 5000), (6, 9000), (12, 16000)]
UPDATED = "2026-12-22"
PHONE_E164 = "+919372407018"
PHONE_HUMAN = "+91 93724 07018"
EMAIL = "subhanilyasbalbale@gmail.com"
WA = "https://wa.me/919372407018"
PORTRAIT = "assets/subhan-balbale-founder-flowcraft-studio.jpg"
NODES = ["Vashi", "Nerul", "Seawoods", "Kharghar", "Belapur", "Panvel", "Airoli"]
SAME_AS = [
    "https://www.linkedin.com/in/subhanbalbale/",
    "https://github.com/subhanbalbale",
    "https://www.instagram.com/_flowcraft.studio/",
    "https://mysitemaker.in/",
    "https://mysitemaker.in/about",
    # Add when live: Facebook page, YouTube channel, Product Hunt maker page,
    # personal Instagram. One URL per line, same format as above.
]

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "build", "pages")


def inr(n):
    s = str(n)
    if len(s) > 3:
        head, tail = s[:-3], s[-3:]
        head = re.sub(r"(\d)(?=(\d\d)+$)", r"\1,", head)
        s = head + "," + tail
    return "₹" + s


def wa(text):
    from urllib.parse import quote
    return WA + "?text=" + quote(text)


def founder_figure():
    """Portrait once uploaded; until then the mascot, so no request ever 404s."""
    if os.path.exists(os.path.join(ROOT, PORTRAIT)):
        return ('<img src="%s" width="800" height="1000" alt="Subhan Balbale, founder of FlowCraft Studio, '
                'in Navi Mumbai" class="h-full w-full object-cover" fetchpriority="high">' % PORTRAIT)
    return ('<button type="button" id="hero-mascot" class="mascot block h-full w-full" '
            'aria-label="Subhan Balbale mascot. Tap for a reaction."></button>')


TOKENS = {
    "{{ORIGIN}}": SITE_ORIGIN,
    "{{SS_ORIGIN}}": STARSCANNER_ORIGIN,
    "{{MSM}}": MYSITEMAKER,
    "{{MSM_PRICE}}": inr(MSM_PRICE),
    "{{MSM_PRICE_NUM}}": str(MSM_PRICE),
    "{{MSM_REGULAR}}": inr(MSM_REGULAR),
    "{{SSRS_MONTH}}": inr(SSRS_MONTH),
    "{{SSRS_MONTH_NUM}}": str(SSRS_MONTH),
    "{{SSRS_3}}": inr(5000), "{{SSRS_6}}": inr(9000), "{{SSRS_12}}": inr(16000),
    "{{SSRS_12_PER_MONTH}}": inr(round(16000 / 12)),
    "{{PHONE}}": PHONE_HUMAN, "{{TEL}}": "tel:" + PHONE_E164, "{{EMAIL}}": EMAIL,
    "{{WA}}": wa("Hi Subhan, I found you on the FlowCraft Studio website."),
    "{{WA_QUOTE}}": wa("Hi Subhan, I would like a quote."),
    "{{WA_SOFTWARE}}": wa("Hi Subhan, I want billing or POS software set up for my business."),
    "{{WA_SEO}}": wa("Hi Subhan, I want to talk about SEO for my business."),
    "{{WA_REVIEWS}}": wa("Hi Subhan, I want the Smart Review System for my outlet."),
    "{{WA_NFC}}": wa("Hi Subhan, I want a quote for NFC review stands or cards."),
    "{{WA_LEADS}}": wa("Hi Subhan, I would like access to LeadsFlowPro."),
    "{{WA_SITE}}": wa("Hi Subhan, I need a website for my business."),
    "{{UPDATED}}": UPDATED,
    "{{YEAR}}": UPDATED[:4],
    "{{FOUNDER_FIGURE}}": founder_figure(),
    "{{SS_STATUS}}": "Live" if STARSCANNER_LIVE else "Launching soon",
}


def fill(text):
    for k, v in TOKENS.items():
        text = text.replace(k, v)
    left = re.findall(r"\{\{[A-Z0-9_]+\}\}", text)
    if left:
        raise SystemExit("unknown tokens: %s" % sorted(set(left)))
    return text


def url(file):
    return SITE_ORIGIN + "/" + ("" if file == "index.html" else file)


# ---------------------------------------------------------------- JSON-LD
def person():
    return {
        "@type": "Person",
        "@id": SITE_ORIGIN + "/#subhan",
        "name": "Subhan Balbale",
        "jobTitle": "Software Engineer, SEO Strategist & Founder of FlowCraft Studio and MySiteMaker",
        "url": SITE_ORIGIN + "/about.html",
        "image": SITE_ORIGIN + "/logos/flowcraft-profile-512x512.png",
        "email": "mailto:" + EMAIL,
        "telephone": PHONE_E164,
        "address": {"@type": "PostalAddress", "addressLocality": "Navi Mumbai",
                    "addressRegion": "Maharashtra", "addressCountry": "IN"},
        "homeLocation": {"@type": "Place", "name": "Navi Mumbai, Maharashtra, India"},
        "description": ("Software engineer and SEO strategist in Navi Mumbai. Founder of FlowCraft Studio "
                        "and MySiteMaker. Studying for a BCA at Amity University Online."),
        "affiliation": {"@type": "CollegeOrUniversity", "name": "Amity University Online"},
        "worksFor": {"@id": SITE_ORIGIN + "/#organization"},
        "knowsAbout": ["Next.js", "React", "TypeScript", "Python", "Node.js", "Firebase",
                       "Google Gemini API", "LLM grounding", "Workflow automation",
                       "Technical SEO", "Answer engine optimisation", "Generative engine optimisation",
                       "Google Business Profile", "Schema.org", "Local SEO",
                       "Restaurant POS", "GST billing", "Pharmacy retail POS", "Delivery dispatch software"],
        "sameAs": SAME_AS,
    }


def organization():
    return {
        "@type": ["Organization", "ProfessionalService"],
        "@id": SITE_ORIGIN + "/#organization",
        "name": "FlowCraft Studio",
        "alternateName": "FlowCraft Studio Navi Mumbai",
        "url": SITE_ORIGIN + "/",
        "logo": SITE_ORIGIN + "/logos/flowcraft-profile-512x512.png",
        "image": SITE_ORIGIN + "/logos/flowcraft-og-banner.png",
        "description": ("Software studio in Navi Mumbai founded by Subhan Balbale. Builds MySiteMaker, "
                        "Star Scanner and LeadsFlowPro, and runs websites, local SEO and business "
                        "software setup for local businesses."),
        "founder": {"@id": SITE_ORIGIN + "/#subhan"},
        "telephone": PHONE_E164,
        "email": EMAIL,
        "priceRange": "₹₹",
        "address": {"@type": "PostalAddress", "addressLocality": "Navi Mumbai",
                    "addressRegion": "Maharashtra", "addressCountry": "IN"},
        "areaServed": [{"@type": "City", "name": "Navi Mumbai"}] +
                      [{"@type": "Place", "name": n + ", Navi Mumbai"} for n in NODES] +
                      [{"@type": "Country", "name": "India"}],
        "sameAs": ["https://www.instagram.com/_flowcraft.studio/", "https://mysitemaker.in/"],
    }


def website():
    return {"@type": "WebSite", "@id": SITE_ORIGIN + "/#website", "url": SITE_ORIGIN + "/",
            "name": "FlowCraft Studio", "inLanguage": "en-IN",
            "publisher": {"@id": SITE_ORIGIN + "/#organization"}}


FAQ = re.compile(r'<details class="faq"[^>]*>\s*<summary>(.*?)</summary>\s*<div class="faq-a">(.*?)</div>\s*</details>', re.S)


def strip(s):
    return re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", "", s))).strip()


def graph(meta, body):
    page = url(meta["file"])
    nodes = [website(), organization(), person()]
    crumbs = meta.get("crumbs", [])
    web = {"@type": meta.get("type", "WebPage"), "@id": page + "#webpage", "url": page,
           "name": meta["title"], "description": meta["description"],
           "isPartOf": {"@id": SITE_ORIGIN + "/#website"},
           "about": {"@id": SITE_ORIGIN + "/" + meta.get("about", "#organization")},
           "dateModified": UPDATED, "inLanguage": "en-IN"}
    if crumbs:
        web["breadcrumb"] = {"@id": page + "#breadcrumb"}
        nodes.append({"@type": "BreadcrumbList", "@id": page + "#breadcrumb", "itemListElement": [
            {"@type": "ListItem", "position": i + 1, "name": n, "item": url(f)}
            for i, (n, f) in enumerate([("Home", "index.html")] + crumbs)]})
    nodes.insert(0, web)
    nodes += json.loads(fill(json.dumps(meta.get("ld", []), ensure_ascii=False)))
    qa = FAQ.findall(body)
    if qa:
        nodes.append({"@type": "FAQPage", "@id": page + "#faq", "mainEntity": [
            {"@type": "Question", "name": strip(q),
             "acceptedAnswer": {"@type": "Answer", "text": strip(a)}} for q, a in qa]})
    return json.dumps({"@context": "https://schema.org", "@graph": nodes}, ensure_ascii=False, indent=1)


# ---------------------------------------------------------------- markup
NAV = [
    ("Products", "index.html#products"),
    ("Web developer", "website-developer-navi-mumbai.html"),
    ("Local SEO", "seo-retainers.html"),
    ("Business software", "custom-software.html"),
    ("About", "about.html"),
]
ARROW = ('<svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" '
         'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>')
WA_ICON = ('<svg class="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 '
           '6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.87 9.87 0 0 0 4.74 1.21c5.46 0 9.91-4.45 '
           '9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2z"/></svg>')
MARK = ('<svg viewBox="-150 -150 300 300" class="h-9 w-9" aria-hidden="true"><rect x="-140" y="-140" width="280" '
        'height="280" rx="68" fill="#fff" stroke="#e2e8f0" stroke-width="4"/><path d="M0-75C-25-75-50-55-50-20V85" '
        'fill="none" stroke="#0f172a" stroke-width="28" stroke-linecap="round"/><path d="M-85-5H20C65-5 90 15 90 45 '
        '90 80 60 98 20 98-15 98-35 80-35 55" fill="none" stroke="#0f172a" stroke-width="28" stroke-linecap="round"/>'
        '<circle cx="125" cy="85" r="18" fill="#ff2e93"/></svg>')


def header(file):
    links = []
    for label, href in NAV:
        cur = ' aria-current="page"' if href == file else ""
        links.append('<a href="%s"%s>%s</a>' % (href, cur, label))
    desk = "\n        ".join(links)
    mob = "\n        ".join(l.replace("<a ", '<a class="rounded-card px-4 py-3 text-lg font-medium hover:bg-white" ', 1)
                           for l in links)
    return f"""
  <a href="#main" class="skip-link">Skip to content</a>
  <header class="sticky top-0 z-50 bg-ground">
    <div class="wrap flex items-center justify-between gap-4 py-3 lg:py-5">
      <a href="index.html" class="flex min-h-[44px] items-center gap-2.5 font-semibold tracking-tight" aria-label="FlowCraft Studio home">
        {MARK}<span class="whitespace-nowrap text-lg">FlowCraft Studio</span>
      </a>
      <nav aria-label="Main" class="nav-pill hidden xl:flex">
        {desk}
      </nav>
      <div class="flex items-center gap-2">
        <a href="{{{{WA}}}}" class="btn hidden sm:inline-flex" target="_blank" rel="noopener">{WA_ICON}<span>WhatsApp Subhan</span></a>
        <button id="nav-toggle" type="button" class="inline-flex h-12 w-12 items-center justify-center rounded-full bg-ink text-white xl:hidden"
                aria-expanded="false" aria-controls="nav-menu">
          <span class="sr-only">Menu</span>
          <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" aria-hidden="true"><path d="M4 9h16M4 15h16"/></svg>
        </button>
      </div>
    </div>
    <div id="nav-menu" hidden class="border-t border-line bg-ground xl:hidden">
      <nav aria-label="Mobile" class="wrap grid gap-1 py-4">
        {mob}
        <a href="{{{{WA}}}}" class="btn mt-3" target="_blank" rel="noopener">{WA_ICON}<span>WhatsApp Subhan</span></a>
      </nav>
    </div>
  </header>
"""


FOOTER = f"""
  <section class="wrap pb-6" aria-labelledby="cta-title">
    <div class="panel bg-ink px-6 py-14 text-white sm:px-12 sm:py-20 lg:px-16">
      <p class="t-small font-medium text-white/80">Direct line, no account manager</p>
      <h2 id="cta-title" class="t-h2 mt-3 max-w-[20ch] text-white">Talk to the person who will build it.</h2>
      <p class="mt-5 max-w-[56ch] text-lg text-white/85">Send Subhan Balbale a WhatsApp message with what your business needs. You get a reply from Subhan himself, not a sales team, between 10am and 7pm, Monday to Saturday.</p>
      <div class="mt-8 flex flex-wrap gap-3">
        <a href="{{{{WA}}}}" class="btn-light" target="_blank" rel="noopener">{WA_ICON}<span>WhatsApp Subhan</span></a>
        <a href="{{{{TEL}}}}" class="btn border border-white/30">Call {{{{PHONE}}}}</a>
      </div>
    </div>
  </section>
  <footer class="wrap pb-12 pt-14">
    <div class="grid grid-cols-[minmax(0,1fr)] gap-10 sm:grid-cols-2 lg:grid-cols-4">
      <div class="min-w-0">
        <a href="index.html" class="flex items-center gap-2.5 font-semibold">{MARK}<span class="whitespace-nowrap text-lg">FlowCraft Studio</span></a>
        <p class="t-small mt-4 text-muted">Software studio founded by Subhan Balbale in Navi Mumbai, Maharashtra, India. Serving Vashi, Nerul, Seawoods, Kharghar, Belapur, Panvel, Airoli and clients across India online.</p>
      </div>
      <nav aria-label="Products" class="min-w-0">
        <h2 class="text-base font-semibold">Products</h2>
        <ul class="t-small mt-3 space-y-1 text-muted">
          <li><a class="inline-block py-1 hover:text-ink" href="sitemaker.html">MySiteMaker</a></li>
          <li><a class="inline-block py-1 hover:text-ink" href="starscanner.html">Star Scanner</a></li>
          <li><a class="inline-block py-1 hover:text-ink" href="reviews.html">Smart Review System</a></li>
          <li><a class="inline-block py-1 hover:text-ink" href="nfc.html">NFC stands and cards</a></li>
          <li><a class="inline-block py-1 hover:text-ink" href="leadsflowpro.html">LeadsFlowPro</a></li>
        </ul>
      </nav>
      <nav aria-label="Services" class="min-w-0">
        <h2 class="text-base font-semibold">Services</h2>
        <ul class="t-small mt-3 space-y-1 text-muted">
          <li><a class="inline-block py-1 hover:text-ink" href="website-developer-navi-mumbai.html">Web developer in Navi Mumbai</a></li>
          <li><a class="inline-block py-1 hover:text-ink" href="seo-retainers.html">Local SEO and Super-SPA</a></li>
          <li><a class="inline-block py-1 hover:text-ink" href="custom-software.html">POS and GST billing software</a></li>
          <li><a class="inline-block py-1 hover:text-ink" href="about.html">About Subhan Balbale</a></li>
          <li><a class="inline-block py-1 hover:text-ink" href="links.html">All links</a></li>
        </ul>
      </nav>
      <div class="min-w-0">
        <h2 class="text-base font-semibold">Contact</h2>
        <ul class="t-small tnum mt-3 space-y-1 text-muted">
          <li><a class="inline-block py-1 hover:text-ink" href="{{{{TEL}}}}">{{{{PHONE}}}}</a></li>
          <li class="break-all"><a class="inline-block py-1 hover:text-ink" href="mailto:{{{{EMAIL}}}}">{{{{EMAIL}}}}</a></li>
          <li><a class="inline-block py-1 hover:text-ink" href="https://www.linkedin.com/in/subhanbalbale/" rel="me noopener" target="_blank">LinkedIn</a> · <a class="inline-block py-1 hover:text-ink" href="https://github.com/subhanbalbale" rel="me noopener" target="_blank">GitHub</a> · <a class="inline-block py-1 hover:text-ink" href="https://www.instagram.com/_flowcraft.studio/" rel="me noopener" target="_blank">Instagram</a></li>
        </ul>
      </div>
    </div>
    <hr class="rule mt-12">
    <p class="t-small mt-6 text-muted">© {{{{YEAR}}}} FlowCraft Studio, founded by Subhan Balbale. Updated <time datetime="{{{{UPDATED}}}}">22 December 2026</time>. No paid ads, no fake reviews, no invented numbers.</p>
  </footer>
"""

SCRIPT = r"""
  <script>
  (function () {
    var btn = document.getElementById('nav-toggle'), menu = document.getElementById('nav-menu');
    if (btn && menu) {
      var set = function (open) { menu.hidden = !open; btn.setAttribute('aria-expanded', String(open)); };
      btn.addEventListener('click', function () { set(menu.hidden); });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !menu.hidden) { set(false); btn.focus(); } });
    }
    var els = [].slice.call(document.querySelectorAll('[data-reveal]'));
    if (els.length && 'IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
      }, { rootMargin: '0px 0px -6% 0px' });
      els.forEach(function (el) { io.observe(el); });
      addEventListener('load', function () { setTimeout(function () { els.forEach(function (el) {
        var r = el.getBoundingClientRect(); if (r.top < innerHeight && r.bottom > 0) el.classList.add('is-in'); }); }, 300); });
    } else { els.forEach(function (el) { el.classList.add('is-in'); }); }
    var box = document.getElementById('hero-mascot');
    if (box) {
      var DIR = ['100% 50%', '100% 100%', '50% 100%', '0% 100%', '0% 50%', '0% 0%', '50% 0%', '100% 0%'];
      var busy = false, n = 0;
      addEventListener('pointermove', function (e) {
        if (busy) return;
        var r = box.getBoundingClientRect(), dx = e.clientX - r.left - r.width / 2, dy = e.clientY - r.top - r.height / 2;
        var a = Math.atan2(dy, dx); if (a < 0) a += Math.PI * 2;
        box.style.backgroundPosition = Math.hypot(dx, dy) < 55 ? '50% 50%' : DIR[Math.round(a / (Math.PI / 4)) % 8];
      }, { passive: true });
      box.addEventListener('click', function () {
        busy = true; n = (n + 1) % 9;
        box.style.backgroundImage = "url('assets/mascot/subhan-reactions.webp')";
        box.style.backgroundPosition = (n % 3) * 50 + '% ' + Math.floor(n / 3) * 50 + '%';
        box.classList.remove('boop-animation'); void box.offsetWidth; box.classList.add('boop-animation');
        setTimeout(function () { busy = false; box.style.backgroundImage = ''; box.classList.remove('boop-animation'); }, 550);
      });
    }
  })();
  </script>
"""


def head(meta):
    page = url(meta["file"])
    robots = "index, follow, max-image-preview:large" if meta.get("index", True) else "noindex, follow"
    t, d = html.escape(meta["title"]), html.escape(meta["description"])
    og = meta.get("og", "logos/flowcraft-og-banner.png")
    canon = '' if not meta.get("index", True) else f'\n  <link rel="canonical" href="{page}">'
    return f"""<!DOCTYPE html>
<html lang="en-IN">
<head>
  <meta charset="UTF-8">{'\n  <base href="/">' if meta.get("base") else ''}
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{t}</title>
  <meta name="description" content="{d}">
  <meta name="robots" content="{robots}">{canon}
  <meta name="author" content="Subhan Balbale">
  <meta name="theme-color" content="#f5f5f4">
  <meta name="google-site-verification" content="googlec400abe8cfba392d">
  <meta property="og:type" content="{meta.get('ogtype', 'website')}">
  <meta property="og:site_name" content="FlowCraft Studio">
  <meta property="og:locale" content="en_IN">
  <meta property="og:title" content="{t}">
  <meta property="og:description" content="{d}">
  <meta property="og:url" content="{page}">
  <meta property="og:image" content="{SITE_ORIGIN}/{og}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="FlowCraft Studio by Subhan Balbale, Navi Mumbai">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" href="favicon.ico" sizes="any">
  <link rel="icon" type="image/svg+xml" href="logos/favicon.svg">
  <link rel="apple-touch-icon" href="logos/apple-touch-icon.png">
  <link rel="preload" href="assets/fonts/outfit-latin-var.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="assets/css/tailwind.css?v=3">
  <script>document.documentElement.classList.add('js')</script>
  <script type="application/ld+json">
{{{{LD}}}}
  </script>
</head>
<body>"""


def render(path):
    raw = io.open(path, encoding="utf-8").read()
    m = re.match(r"\s*<!--meta\s*(\{.*?\})\s*-->\s*(.*)$", raw, re.S)
    if not m:
        raise SystemExit("%s: missing <!--meta {...} --> header" % path)
    meta, body = json.loads(m.group(1)), m.group(2)
    body = fill(body)
    doc = (head(meta) + header(meta["file"]) + '\n  <main id="main">\n' + body + "\n  </main>\n"
           + (FOOTER if meta.get("cta", True) else "") + SCRIPT + "</body>\n</html>\n")
    doc = fill(doc.replace("{{LD}}", graph(meta, body)))
    for bad in ("—", "–"):
        if bad in body or bad in meta["title"] + meta["description"]:
            raise SystemExit("%s: dash %r in copy (house style bans it)" % (meta["file"], bad))
    io.open(os.path.join(ROOT, meta["file"]), "w", encoding="utf-8", newline="\n").write(doc)
    return meta


def sitemap(metas):
    rows = "".join(
        "  <url><loc>%s</loc><lastmod>%s</lastmod></url>\n" % (url(m["file"]), UPDATED)
        for m in metas if m.get("index", True))
    return '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + rows + "</urlset>\n"


def main():
    metas = []
    for name in sorted(os.listdir(SRC)):
        p = os.path.join(SRC, name)
        if name.endswith(".html"):
            metas.append(render(p))
            print("%-38s rendered" % metas[-1]["file"])
        elif name.endswith(".txt"):          # robots.txt, llms.txt, llms-full.txt
            io.open(os.path.join(ROOT, name), "w", encoding="utf-8", newline="\n").write(
                fill(io.open(p, encoding="utf-8").read()))
            print("%-38s rendered" % name)
    io.open(os.path.join(ROOT, "sitemap.xml"), "w", encoding="utf-8", newline="\n").write(sitemap(metas))
    print("sitemap.xml                            %d URLs" % sum(1 for m in metas if m.get("index", True)))


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    main()
