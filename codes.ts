--- src/data/codes.ts (原始)


+++ src/data/codes.ts (修改后)
/* ─────────────────────────────────────────────────────────────
   جميع الأكواد الجاهزة للقالب — انسخ أو حمّل مباشرة من الواجهة
   ───────────────────────────────────────────────────────────── */

export const bloggerTemplate = `<?xml version="1.0" encoding="UTF-8" ?>
<!DOCTYPE html>
<!-- ════════════════════════════════════════════════════════════════
     قالب أُفُق لبلوجر — الإصدار 3.0
     ✔ متوافق 100% مع سياسات AdSense
     ✔ سيو كامل: ميتا + Open Graph + Twitter Cards + Schema JSON-LD
     ✔ تصميم متجاوب + وضع ليلي + دعم RTL
     ▸ استبدل كل ca-pub-XXXXXXXXXXXXXXXX بمعرّف أدسنس الخاص بك
     ▸ استبدل SLOT_ID برقم كل وحدة إعلانية
════════════════════════════════════════════════════════════════ -->
<html b:defaultwidgetversion='2' b:layoutsVersion='3' b:responsive='true' b:templateVersion='3.0.0' expr:dir='blog.languageDirection' expr:lang='blog.locale' xmlns='http://www.w3.org/1999/xhtml' xmlns:b='http://www.google.com/2005/gml/b' xmlns:data='http://www.google.com/2005/gml/data' xmlns:expr='http://www.google.com/2005/gml/expr'>

<head>
<meta charset='utf-8'/>
<meta content='width=device-width, initial-scale=1' name='viewport'/>
<meta content='IE=edge' http-equiv='X-UA-Compatible'/>

<!-- ═══ 1) العنوان الذكي لكل نوع صفحة ═══ -->
<title><view.title.escaped/><b:if cond='view.isHomepage'> | <blog.description.escaped/></b:if></title>

<!-- ═══ 2) الوصف الذكي (الصفحة الرئيسية / المقال / الصفحات) ═══ -->
<meta expr:content='view.description.escaped != &quot;&quot; ? view.description.escaped : blog.metaDescription.escaped' name='description'/>
<b:if cond='view.isPost and post.labels.any'>
<meta expr:content='post.labels.map(l => l.name).join(&quot;, &quot;)' name='keywords'/>
</b:if>
<meta content='index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1' name='robots'/>
<b:if cond='view.isSearch or view.isArchive'>
<meta content='noindex, follow' name='robots'/>
</b:if>
<meta content='ar' name='language'/>
<meta content='global' name='distribution'/>
<meta content='7 days' name='revisit-after'/>
<!-- ضع رمز تحقق مشرفي المواقع هنا:
<meta content='YOUR_GOOGLE_SITE_VERIFICATION' name='google-site-verification'/> -->
<!-- معرّف حساب أدسنس (طريقة التحقق الحديثة):
<meta content='ca-pub-XXXXXXXXXXXXXXXX' name='google-adsense-account'/> -->

<!-- ═══ 3) الرابط القانوني Canonical ═══ -->
<link expr:href='blog.canonicalUrl' rel='canonical'/>
<link expr:href='blog.homepageUrl + &quot;feeds/posts/default&quot;' expr:title='blog.title + &quot; - RSS&quot;' rel='alternate' type='application/atom+xml'/>

<!-- ═══ 4) Open Graph لفيسبوك وواتساب ═══ -->
<meta expr:content='view.title.escaped' property='og:title'/>
<meta expr:content='view.description.escaped' property='og:description'/>
<meta expr:content='blog.canonicalUrl' property='og:url'/>
<meta expr:content='blog.title' property='og:site_name'/>
<meta content='ar_AR' property='og:locale'/>
<meta expr:content='view.isPost ? &quot;article&quot; : &quot;website&quot;' property='og:type'/>
<b:if cond='view.featuredImage'>
<meta expr:content='view.featuredImage' property='og:image'/>
<meta expr:content='view.featuredImage' property='og:image:secure_url'/>
<meta content='1200' property='og:image:width'/>
<meta content='630' property='og:image:height'/>
</b:if>

<!-- ═══ 5) Twitter Cards ═══ -->
<meta content='summary_large_image' name='twitter:card'/>
<meta expr:content='view.title.escaped' name='twitter:title'/>
<meta expr:content='view.description.escaped' name='twitter:description'/>
<b:if cond='view.featuredImage'>
<meta expr:content='view.featuredImage' name='twitter:image'/>
</b:if>

<!-- ═══ 6) بيانات المقالة المنظمة ═══ -->
<b:if cond='view.isPost'>
<meta expr:content='post.date.iso8601' property='article:published_time'/>
<meta expr:content='post.lastUpdated.iso8601' property='article:modified_time'/>
<meta expr:content='post.author.name' property='article:author'/>
<b:loop values='post.labels' var='label'>
<meta expr:content='label.name' property='article:tag'/>
</b:loop>
</b:if>

<!-- ═══ 7) البيانات المنظمة Schema JSON-LD ═══ -->
<b:if cond='view.isHomepage'>
<script type='application/ld+json'>
{
  &quot;@context&quot;: &quot;https://schema.org&quot;,
  &quot;@type&quot;: &quot;WebSite&quot;,
  &quot;name&quot;: &quot;<blog.title.jsonEscaped/>&quot;,
  &quot;url&quot;: &quot;<blog.homepageUrl.jsonEscaped/>&quot;,
  &quot;description&quot;: &quot;<blog.description.jsonEscaped/>&quot;,
  &quot;inLanguage&quot;: &quot;ar&quot;,
  &quot;potentialAction&quot;: {
    &quot;@type&quot;: &quot;SearchAction&quot;,
    &quot;target&quot;: &quot;<blog.homepageUrl.jsonEscaped/>search?q={search_term_string}&quot;,
    &quot;query-input&quot;: &quot;required name=search_term_string&quot;
  }
}
</script>
</b:if>

<!-- ═══ 8) الهوية والأيقونات ═══ -->
<meta content='#0E8A6D' name='theme-color'/>
<meta content='#0E8A6D' name='msapplication-TileColor'/>
<link expr:href='blog.blogspotFaviconUrl' rel='icon' type='image/x-icon'/>

<!-- ═══ 9) الخطوط والأداء ═══ -->
<link href='https://fonts.googleapis.com' rel='preconnect'/>
<link crossorigin='anonymous' href='https://fonts.gstatic.com' rel='preconnect'/>
<link href='https://fonts.googleapis.com/css2?family=Tajawal:wght@400;500;700;800&amp;family=Changa:wght@600;700;800&amp;display=swap' rel='stylesheet'/>

<!-- ═══ 10) سكربت أدسنس الرئيسي — ضع معرّفك ═══ -->
<script async='async' crossorigin='anonymous' src='https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXXXXXXXX'></script>

<b:skin><![CDATA[
/*
<!-- ════════════ قالب أُفُق — الأنماط ════════════ -->
<Variable name="body.background" description="خلفية الصفحة" type="background" color="#F4F7F6" default="#F4F7F6" value="#F4F7F6"/>
*/

:root{
  --bg:#F4F7F6; --surface:#FFFFFF; --ink:#10241F; --muted:#5F7770;
  --line:#E2EAE7; --brand:#0E8A6D; --brand-2:#0B6B55; --accent:#F2B33D;
  --brand-soft:rgba(14,138,109,.09); --shadow:0 10px 30px rgba(16,36,31,.07);
  --radius:14px; --head-h:68px;
}
[data-theme="dark"]{
  --bg:#0D1B18; --surface:#132722; --ink:#E7F3EF; --muted:#93AAA3;
  --line:#1F3A34; --brand:#2FE0B8; --brand-2:#63ECC9;
  --brand-soft:rgba(47,224,184,.1); --shadow:0 12px 32px rgba(0,0,0,.35);
}
*{margin:0;padding:0;box-sizing:border-box}
html{scroll-behavior:smooth}
body{background:var(--bg);color:var(--ink);font-family:'Tajawal',sans-serif;line-height:1.9;font-size:16px;transition:background .35s,color .35s}
a{color:inherit;text-decoration:none}
img{max-width:100%;display:block}
.wrap{max-width:1180px;margin:0 auto;padding:0 20px}
h1,h2,h3,h4{font-family:'Changa','Tajawal',sans-serif;line-height:1.45}

/* ─── الترويسة ─── */
.site-header{position:sticky;top:0;z-index:60;background:color-mix(in srgb,var(--surface) 92%,transparent);backdrop-filter:blur(10px);border-bottom:1px solid var(--line)}
.header-in{display:flex;align-items:center;gap:22px;height:var(--head-h)}
.brand{display:flex;align-items:center;gap:10px;font-family:'Changa';font-weight:800;font-size:1.35rem}
.brand-mark{width:38px;height:38px;border-radius:11px;background:linear-gradient(135deg,var(--brand),var(--brand-2));color:#fff;display:grid;place-items:center;font-size:1.2rem;box-shadow:0 6px 16px color-mix(in srgb,var(--brand) 35%,transparent)}
.site-nav{display:flex;gap:4px;margin-inline-start:auto}
.site-nav a{padding:8px 14px;border-radius:9px;font-weight:500;color:var(--muted);transition:.25s}
.site-nav a:hover,.site-nav a.active{color:var(--brand);background:var(--brand-soft)}
.search-form{display:flex;align-items:center;background:var(--bg);border:1px solid var(--line);border-radius:10px;padding:0 12px;height:40px;transition:.25s}
.search-form:focus-within{border-color:var(--brand);box-shadow:0 0 0 3px var(--brand-soft)}
.search-form input{border:0;outline:0;background:transparent;color:var(--ink);font-family:inherit;width:150px}
.theme-btn,.nav-btn{width:40px;height:40px;border-radius:10px;border:1px solid var(--line);background:var(--surface);color:var(--ink);cursor:pointer;display:grid;place-items:center;transition:.25s}
.theme-btn:hover,.nav-btn:hover{border-color:var(--brand);color:var(--brand);transform:translateY(-1px)}
.nav-btn{display:none}

/* ─── مساحات أدسنس ─── */
.ad-slot{border:2px dashed color-mix(in srgb,var(--brand) 40%,var(--line));border-radius:12px;background:var(--brand-soft);display:flex;align-items:center;justify-content:center;color:var(--muted);font-size:.82rem;overflow:hidden;text-align:center;padding:8px}
.ad-header{min-height:100px;margin:18px 0}
.ad-infeed{min-height:120px}
.ad-article{min-height:290px;margin:26px 0}
.ad-sidebar{min-height:260px}
.ad-end{min-height:120px;margin-top:26px}

/* ─── التخطيط ─── */
.layout{display:grid;grid-template-columns:1fr 320px;gap:36px;padding-top:26px;padding-bottom:60px}
.section-head{display:flex;align-items:center;justify-content:space-between;margin:34px 0 18px}
.section-head h2{font-size:1.45rem;position:relative;padding-inline-start:14px}
.section-head h2::before{content:&quot;&quot;;position:absolute;inset-inline-start:0;top:12%;height:76%;width:4px;border-radius:4px;background:linear-gradient(var(--brand),var(--accent))}
.section-head a{color:var(--brand);font-weight:700;font-size:.9rem}

/* ─── بطاقة البطل (أحدث مقال) ─── */
.hero-card{display:grid;grid-template-columns:1.05fr 1fr;background:var(--surface);border:1px solid var(--line);border-radius:18px;overflow:hidden;box-shadow:var(--shadow);transition:.35s}
.hero-card:hover{transform:translateY(-4px);box-shadow:0 20px 44px rgba(16,36,31,.12)}
.hero-media{min-height:300px;overflow:hidden}
.hero-media img{width:100%;height:100%;object-fit:cover;transition:transform .8s ease}
.hero-card:hover .hero-media img{transform:scale(1.05)}
.hero-body{padding:34px;display:flex;flex-direction:column;gap:12px;justify-content:center}
.hero-body h2{font-size:1.7rem}
.hero-body h2 a:hover{color:var(--brand)}

/* ─── شبكة المقالات ─── */
.posts-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(290px,1fr));gap:22px}
.post-card{background:var(--surface);border:1px solid var(--line);border-radius:var(--radius);overflow:hidden;display:flex;flex-direction:column;transition:.3s;box-shadow:0 2px 10px rgba(16,36,31,.04)}
.post-card:hover{transform:translateY(-5px);box-shadow:var(--shadow);border-color:color-mix(in srgb,var(--brand) 35%,var(--line))}
.card-media{aspect-ratio:16/10;overflow:hidden}
.card-media img{width:100%;height:100%;object-fit:cover;transition:transform .7s ease}
.post-card:hover .card-media img{transform:scale(1.06)}
.card-body{padding:18px 20px 20px;display:flex;flex-direction:column;gap:10px;flex:1}
.card-labels{display:flex;gap:6px;flex-wrap:wrap}
.chip{font-size:.74rem;font-weight:700;color:var(--brand);background:var(--brand-soft);padding:3px 11px;border-radius:99px;transition:.25s}
.chip:hover{background:var(--brand);color:#fff}
.card-title{font-size:1.1rem;line-height:1.6}
.card-title a:hover{color:var(--brand)}
.card-snippet{color:var(--muted);font-size:.9rem;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.card-meta{margin-top:auto;padding-top:12px;border-top:1px solid var(--line);display:flex;align-items:center;gap:12px;color:var(--muted);font-size:.78rem;flex-wrap:wrap}
.card-meta a:hover{color:var(--brand)}

/* ─── صفحة المقال ─── */
.post-single{background:var(--surface);border:1px solid var(--line);border-radius:18px;padding:38px 42px;box-shadow:var(--shadow)}
.crumbs{font-size:.82rem;color:var(--muted);margin-bottom:14px}
.crumbs a:hover{color:var(--brand)}
.post-title{font-size:2rem;margin-bottom:14px}
.post-meta{display:flex;gap:16px;flex-wrap:wrap;color:var(--muted);font-size:.85rem;padding-bottom:20px;border-bottom:1px solid var(--line)}
.post-hero-img{border-radius:14px;margin-top:24px;width:100%}
.post-content{font-size:1.05rem;line-height:2.15}
.post-content h2,.post-content h3{margin:28px 0 12px;color:var(--ink)}
.post-content p{margin-bottom:16px}
.post-content img{border-radius:12px;margin:18px auto}
.post-content blockquote{border-inline-start:4px solid var(--accent);background:var(--brand-soft);padding:14px 20px;border-radius:0 12px 12px 0;margin:20px 0;font-weight:500}
.post-content a{color:var(--brand);font-weight:700;border-bottom:1px solid color-mix(in srgb,var(--brand) 40%,transparent)}
.post-content ul,.post-content ol{padding-inline-start:24px;margin-bottom:16px}
.post-content code{background:var(--brand-soft);padding:2px 8px;border-radius:6px;font-size:.88em}
.share-row{display:flex;gap:10px;flex-wrap:wrap;margin-top:26px}
.share-btn{display:inline-flex;align-items:center;gap:8px;padding:9px 18px;border-radius:10px;font-weight:700;font-size:.85rem;background:var(--bg);border:1px solid var(--line);transition:.25s}
.share-btn:hover{background:var(--brand);border-color:var(--brand);color:#fff;transform:translateY(-2px)}
.author-box{display:flex;gap:18px;align-items:center;background:var(--bg);border:1px solid var(--line);border-radius:14px;padding:20px;margin-top:30px}
.author-ava{width:64px;height:64px;border-radius:50%;background:linear-gradient(135deg,var(--brand),var(--accent));display:grid;place-items:center;color:#fff;font-family:'Changa';font-size:1.5rem;font-weight:800;flex-shrink:0}

/* ─── الترقيم ─── */
.pager{display:flex;justify-content:center;gap:12px;margin-top:36px}
.pager a{padding:11px 26px;border-radius:11px;background:var(--surface);border:1px solid var(--line);font-weight:700;transition:.25s}
.pager a:hover{background:var(--brand);color:#fff;border-color:var(--brand);transform:translateY(-2px)}

/* ─── الشريط الجانبي ─── */
.sidebar{display:flex;flex-direction:column;gap:22px}
.widget{background:var(--surface);border:1px solid var(--line);border-radius:var(--radius);padding:22px;box-shadow:0 2px 10px rgba(16,36,31,.04)}
.widget-title{font-size:1.05rem;margin-bottom:14px;padding-inline-start:12px;position:relative}
.widget-title::before{content:&quot;&quot;;position:absolute;inset-inline-start:0;top:15%;height:70%;width:3.5px;border-radius:4px;background:linear-gradient(var(--brand),var(--accent))}
.popular-list{list-style:none;display:flex;flex-direction:column;gap:12px}
.popular-list li{display:flex;gap:12px;align-items:flex-start}
.pop-num{font-family:'Changa';font-weight:800;color:var(--brand);opacity:.55;font-size:1.25rem;line-height:1.3}
.popular-list a{font-weight:500;font-size:.92rem;line-height:1.7}
.popular-list a:hover{color:var(--brand)}
.label-cloud{display:flex;flex-wrap:wrap;gap:8px}
.label-cloud .chip{display:inline-flex;gap:6px;align-items:center}
.chip-count{opacity:.65;font-size:.7rem}

/* ─── التذييل ─── */
.site-footer{background:var(--surface);border-top:1px solid var(--line);margin-top:20px}
.footer-grid{display:grid;grid-template-columns:1.3fr 1fr 1fr;gap:34px;padding:44px 20px}
.footer-bottom{border-top:1px solid var(--line);padding:16px 20px;text-align:center;color:var(--muted);font-size:.83rem}
.footer-bottom b{color:var(--brand)}
.footer-links{display:flex;flex-direction:column;gap:10px}
.footer-links a{color:var(--muted);transition:.2s}
.footer-links a:hover{color:var(--brand);padding-inline-start:6px}

.skip{position:absolute;top:-60px;inset-inline-start:16px;background:var(--brand);color:#fff;padding:10px 18px;border-radius:10px;z-index:99;transition:.3s}
.skip:focus{top:12px}

/* ─── التجاوب ─── */
@media (max-width:1020px){
  .layout{grid-template-columns:1fr}
  .sidebar{display:grid;grid-template-columns:1fr 1fr;align-items:start}
  .footer-grid{grid-template-columns:1fr 1fr}
}
@media (max-width:720px){
  .hero-card{grid-template-columns:1fr}
  .hero-media{min-height:210px}
  .post-single{padding:26px 20px}
  .post-title{font-size:1.5rem}
  .site-nav{position:fixed;inset-inline:0;top:var(--head-h);background:var(--surface);flex-direction:column;padding:14px;border-bottom:1px solid var(--line);display:none;box-shadow:var(--shadow)}
  .site-nav.open{display:flex}
  .nav-btn{display:grid}
  .search-form{display:none}
  .sidebar{grid-template-columns:1fr}
  .footer-grid{grid-template-columns:1fr;gap:24px}
}
@media (prefers-reduced-motion:reduce){
  html{scroll-behavior:auto}
  *,*::before,*::after{animation:none!important;transition:none!important}
}
]]></b:skin>
</head>

<body>
<a class='skip' href='#main'>تخطَّ إلى المحتوى</a>

<!-- ═══════════ الترويسة ═══════════ -->
<header class='site-header'>
  <div class='wrap header-in'>
    <a class='brand' expr:href='blog.homepageUrl'>
      <span class='brand-mark'>أ</span>
      <span><blog.title/></span>
    </a>

    <nav class='site-nav' id='siteNav'>
      <b:section id='header-nav' maxwidgets='1' showaddelement='yes'>
        <b:widget id='PageList1' locked='false' title='صفحات المدونة' type='PageList' version='2'>
          <b:includable id='main'>
            <b:loop values='links' var='link'>
              <a expr:class='link.isCurrentPage ? &quot;active&quot; : &quot;&quot;' expr:href='link.href'><link.title/></a>
            </b:loop>
          </b:includable>
        </b:widget>
      </b:section>
    </nav>

    <div style='display:flex;gap:10px;align-items:center'>
      <form class='search-form' expr:action='blog.homepageUrl + &quot;search&quot;' method='get' role='search'>
        <input aria-label='بحث' name='q' placeholder='ابحث في المدونة…' type='search'/>
        <button style='border:0;background:none;color:var(--brand);cursor:pointer' type='submit'>⌕</button>
      </form>
      <button aria-label='تبديل الوضع الليلي' class='theme-btn' id='themeToggle' type='button'>◐</button>
      <button aria-label='القائمة' class='nav-btn' id='navToggle' type='button'>☰</button>
    </div>
  </div>
</header>

<!-- ═══════ إعلان أدسنس ① : الهيدر (728×90 متجاوب) ═══════ -->
<div class='wrap'>
  <div class='ad-slot ad-header'>
    <ins class='adsbygoogle' data-ad-client='ca-pub-XXXXXXXXXXXXXXXX' data-ad-format='auto' data-ad-slot='SLOT_ID_HEADER' data-full-width-responsive='true' style='display:block'></ins>
    <script>(adsbygoogle = window.adsbygoogle || []).push({});</script>
  </div>
</div>

<div class='wrap layout'>

  <!-- ═══════════ المحتوى الرئيسي ═══════════ -->
  <main id='main'>
    <b:section id='main-posts' showaddelement='no'>
      <b:widget id='Blog1' locked='true' title='مشاركات المدونة' type='Blog' version='2'>
        <b:includable id='main'>

          <!-- ══ عرض الصفحة الرئيسية وصفحات التسميات ══ -->
          <b:if cond='view.isMultipleItems'>

            <b:if cond='view.isHomepage'>
              <b:loop index='i' values='posts' var='post'>
                <b:if cond='i == 0'>
                  <a class='hero-card' expr:href='post.url'>
                    <b:if cond='post.firstImageUrl'>
                      <span class='hero-media'>
                        <img expr:alt='post.title' expr:src='post.firstImageUrl' loading='eager'/>
                      </span>
                    </b:if>
                    <span class='hero-body'>
                      <span class='card-labels'>
                        <b:if cond='post.labels.any'>
                          <span class='chip'><post.labels.first.name/></span>
                        </b:if>
                        <span class='chip' style='background:color-mix(in srgb,var(--accent) 18%,transparent);color:var(--accent)'>مقال مميز</span>
                      </span>
                      <h2><post.title/></h2>
                      <p class='card-snippet' style='-webkit-line-clamp:3'><post.snippets.short/></p>
                      <span class='card-meta' style='border:0;padding:0'>
                        <span><post.author.name/></span>•<span><post.date/></span>•<span><post.numberOfComments/> تعليق</span>
                      </span>
                    </span>
                  </a>
                </b:if>
              </b:loop>
              <div class='section-head'>
                <h2>أحدث المقالات</h2>
              </div>
            </b:if>

            <div class='posts-grid'>
              <b:loop index='i' values='posts' var='post'>
                <b:if cond='view.isHomepage and i == 0'>
                <b:else/>
                  <article class='post-card'>
                    <b:if cond='post.firstImageUrl'>
                      <a class='card-media' expr:href='post.url'>
                        <img expr:alt='post.title' expr:src='post.firstImageUrl' loading='lazy'/>
                      </a>
                    </b:if>
                    <div class='card-body'>
                      <div class='card-labels'>
                        <b:loop values='post.labels' var='label'>
                          <a class='chip' expr:href='label.url'><label.name/></a>
                        </b:loop>
                      </div>
                      <h3 class='card-title'><a expr:href='post.url'><post.title/></a></h3>
                      <p class='card-snippet'><post.snippets.short/></p>
                      <div class='card-meta'>
                        <span><post.author.name/></span>•<span><post.date/></span>
                        <a expr:href='post.commentsUrl'><post.numberOfComments/> تعليق</a>
                      </div>
                    </div>
                  </article>
                </b:if>

                <!-- ═══ إعلان أدسنس ② : بين المقالات (بعد ثالث بطاقة) ═══ -->
                <b:if cond='i == 3'>
                  <div class='ad-slot ad-infeed'>
                    <ins class='adsbygoogle' data-ad-client='ca-pub-XXXXXXXXXXXXXXXX' data-ad-format='fluid' data-ad-layout='in-feed' data-ad-slot='SLOT_ID_INFEED' style='display:block'></ins>
                    <script>(adsbygoogle = window.adsbygoogle || []).push({});</script>
                  </div>
                </b:if>
              </b:loop>
            </div>

            <nav class='pager' aria-label='التنقل بين الصفحات'>
              <b:if cond='newerPageUrl'>
                <a expr:href='newerPageUrl'>→ الأحدث</a>
              </b:if>
              <b:if cond='olderPageUrl'>
                <a expr:href='olderPageUrl'>الأقدم ←</a>
              </b:if>
            </nav>

          <!-- ══ عرض صفحة المقال الكاملة ══ -->
          <b:else/>
            <b:loop values='posts' var='post'>
              <article class='post-single'>
                <nav class='crumbs' aria-label='مسار التنقل'>
                  <a expr:href='blog.homepageUrl'>الرئيسية</a> ›
                  <b:if cond='post.labels.any'>
                    <a expr:href='post.labels.first.url'><post.labels.first.name/></a> ›
                  </b:if>
                  <span><post.title/></span>
                </nav>

                <h1 class='post-title'><post.title/></h1>
                <div class='post-meta'>
                  <span>✎ <post.author.name/></span>
                  <span>🕐 <post.date/></span>
                  <a expr:href='post.commentsUrl'>💬 <post.numberOfComments/> تعليق</a>
                </div>

                <b:if cond='post.firstImageUrl'>
                  <img class='post-hero-img' expr:alt='post.title' expr:src='post.firstImageUrl'/>
                </b:if>

                <!-- ═══ إعلان أدسنس ③ : داخل المقال (336×280) ═══ -->
                <div class='ad-slot ad-article'>
                  <ins class='adsbygoogle' data-ad-client='ca-pub-XXXXXXXXXXXXXXXX' data-ad-format='auto' data-ad-slot='SLOT_ID_ARTICLE' data-full-width-responsive='true' style='display:block'></ins>
                  <script>(adsbygoogle = window.adsbygoogle || []).push({});</script>
                </div>

                <div class='post-content'>
                  <post.body/>
                </div>

                <div class='card-labels' style='margin-top:22px'>
                  <b:loop values='post.labels' var='label'>
                    <a class='chip' expr:href='label.url'># <label.name/></a>
                  </b:loop>
                </div>

                <!-- ═══ أزرار المشاركة ═══ -->
                <div class='share-row'>
                  <a class='share-btn' expr:href='&quot;https://twitter.com/intent/tweet?url=&quot; + post.url + &quot;&amp;text=&quot; + post.title' rel='nofollow noopener' target='_blank'>𝕏 نشر على إكس</a>
                  <a class='share-btn' expr:href='&quot;https://www.facebook.com/sharer/sharer.php?u=&quot; + post.url' rel='nofollow noopener' target='_blank'>f مشاركة فيسبوك</a>
                  <a class='share-btn' expr:href='&quot;https://api.whatsapp.com/send?text=&quot; + post.title + &quot; &quot; + post.url' rel='nofollow noopener' target='_blank'>✆ واتساب</a>
                  <a class='share-btn' expr:href='&quot;https://t.me/share/url?url=&quot; + post.url + &quot;&amp;text=&quot; + post.title' rel='nofollow noopener' target='_blank'>✈ تيليجرام</a>
                </div>

                <!-- ═══ إعلان أدسنس ④ : نهاية المقال ═══ -->
                <div class='ad-slot ad-end'>
                  <ins class='adsbygoogle' data-ad-client='ca-pub-XXXXXXXXXXXXXXXX' data-ad-format='auto' data-ad-slot='SLOT_ID_END' data-full-width-responsive='true' style='display:block'></ins>
                  <script>(adsbygoogle = window.adsbygoogle || []).push({});</script>
                </div>

                <div class='author-box'>
                  <span class='author-ava'><post.author.name/></span>
                  <div>
                    <h4 style='margin-bottom:4px'>كتبه <post.author.name/></h4>
                    <p style='color:var(--muted);font-size:.9rem'>كاتب محتوى متخصص في التقنية والسيو. تابع المزيد من المقالات عبر <a expr:href='post.author.profileUrl' style='color:var(--brand);font-weight:700'>الملف الشخصي</a>.</p>
                  </div>
                </div>
              </article>

              <!-- ═══ Schema خاص بالمقال (BlogPosting) ═══ -->
              <script type='application/ld+json'>
              {
                &quot;@context&quot;: &quot;https://schema.org&quot;,
                &quot;@type&quot;: &quot;BlogPosting&quot;,
                &quot;headline&quot;: &quot;<post.title.jsonEscaped/>&quot;,
                &quot;description&quot;: &quot;<post.snippets.short.jsonEscaped/>&quot;,
                &quot;datePublished&quot;: &quot;<post.date.iso8601/>&quot;,
                &quot;dateModified&quot;: &quot;<post.lastUpdated.iso8601/>&quot;,
                &quot;author&quot;: { &quot;@type&quot;: &quot;Person&quot;, &quot;name&quot;: &quot;<post.author.name.jsonEscaped/>&quot; },
                &quot;publisher&quot;: { &quot;@type&quot;: &quot;Organization&quot;, &quot;name&quot;: &quot;<blog.title.jsonEscaped/>&quot; },
                &quot;mainEntityOfPage&quot;: &quot;<post.url.jsonEscaped/>&quot;
              }
              </script>
            </b:loop>
          </b:if>

        </b:includable>
      </b:widget>
    </b:section>
  </main>

  <!-- ═══════════ الشريط الجانبي ═══════════ -->
  <aside class='sidebar' aria-label='الشريط الجانبي'>
    <b:section id='sidebar' showaddelement='yes'>

      <b:widget id='HTML50' locked='false' title='عن المدونة' type='HTML' version='2'>
        <b:includable id='main'>
          <div class='widget'>
            <b:if cond='title != &quot;&quot;'><h3 class='widget-title'><title/></h3></b:if>
            <div class='widget-content'><content/></div>
          </div>
        </b:includable>
      </b:widget>

      <!-- ═══ إعلان أدسنس ⑤ : الشريط الجانبي (300×250) ═══ -->
      <b:widget id='HTML51' locked='false' title='إعلان' type='HTML' version='2'>
        <b:includable id='main'>
          <div class='widget' style='padding:14px'>
            <div class='ad-slot ad-sidebar'>
              <ins class='adsbygoogle' data-ad-client='ca-pub-XXXXXXXXXXXXXXXX' data-ad-format='auto' data-ad-slot='SLOT_ID_SIDEBAR' data-full-width-responsive='true' style='display:block'></ins>
              <script>(adsbygoogle = window.adsbygoogle || []).push({});</script>
            </div>
          </div>
        </b:includable>
      </b:widget>

      <b:widget id='PopularPosts1' locked='false' title='الأكثر قراءة' type='PopularPosts' version='2'>
        <b:includable id='main'>
          <div class='widget'>
            <h3 class='widget-title'><title/></h3>
            <ol class='popular-list'>
              <b:loop index='i' values='posts' var='post'>
                <li>
                  <span class='pop-num'>0<b:eval expr='i + 1'/></span>
                  <a expr:href='post.url'><post.title/></a>
                </li>
              </b:loop>
            </ol>
          </div>
        </b:includable>
      </b:widget>

      <b:widget id='Label1' locked='false' title='التصنيفات' type='Label' version='2'>
        <b:includable id='main'>
          <div class='widget'>
            <h3 class='widget-title'><title/></h3>
            <div class='label-cloud'>
              <b:loop values='labels' var='label'>
                <a class='chip' expr:href='label.url'><label.name/> <span class='chip-count'>(<label.count/>)</span></a>
              </b:loop>
            </div>
          </div>
        </b:includable>
      </b:widget>

    </b:section>
  </aside>
</div>

<!-- ═══════════ التذييل ═══════════ -->
<footer class='site-footer'>
  <div class='wrap footer-grid'>
    <b:section id='footer-a' showaddelement='yes'>
      <b:widget id='HTML52' locked='false' title='نبذة عنّا' type='HTML' version='2'>
        <b:includable id='main'>
          <div>
            <b:if cond='title != &quot;&quot;'><h3 class='widget-title'><title/></h3></b:if>
            <div style='color:var(--muted);font-size:.92rem'><content/></div>
          </div>
        </b:includable>
      </b:widget>
    </b:section>
    <b:section id='footer-b' showaddelement='yes'>
      <b:widget id='LinkList1' locked='false' title='روابط مهمة' type='LinkList' version='2'>
        <b:includable id='main'>
          <div>
            <h3 class='widget-title'><title/></h3>
            <div class='footer-links'>
              <b:loop values='links' var='link'>
                <a expr:href='link.target'><link.name/></a>
              </b:loop>
            </div>
          </div>
        </b:includable>
      </b:widget>
    </b:section>
    <div>
      <h3 class='widget-title'>تابعنا</h3>
      <div class='footer-links'>
        <a expr:href='blog.homepageUrl + &quot;feeds/posts/default&quot;'>📡 خلاصة RSS</a>
        <a expr:href='blog.homepageUrl + &quot;sitemap.xml&quot;'>🗺 خريطة الموقع</a>
        <a expr:href='blog.homepageUrl + &quot;p/about.html&quot;'>من نحن</a>
        <a expr:href='blog.homepageUrl + &quot;p/privacy.html&quot;'>سياسة الخصوصية</a>
      </div>
    </div>
  </div>
  <div class='footer-bottom'>
    © <span id='yearNow'>2025</span> <b><blog.title/></b> — جميع الحقوق محفوظة · قالب أُفُق v3.0
  </div>
</footer>

<!-- ═══════════ السكربتات ═══════════ -->
<script>//<![CDATA[
(function(){
  /* الوضع الليلي مع حفظ التفضيل */
  var root=document.documentElement;
  var saved=localStorage.getItem('ufuq-theme');
  if(saved){root.setAttribute('data-theme',saved);}
  else if(window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches){root.setAttribute('data-theme','dark');}
  var t=document.getElementById('themeToggle');
  if(t){t.addEventListener('click',function(){
    var next=root.getAttribute('data-theme')==='dark'?'light':'dark';
    root.setAttribute('data-theme',next);
    localStorage.setItem('ufuq-theme',next);
  });}
  /* قائمة الجوال */
  var n=document.getElementById('navToggle'),nav=document.getElementById('siteNav');
  if(n&&nav){n.addEventListener('click',function(){nav.classList.toggle('open');});}
  /* السنة تلقائيا */
  var y=document.getElementById('yearNow');
  if(y){y.textContent=new Date().getFullYear();}
})();
//]]></script>

</body>
</html>`;

/* ────────────────────────────────────────────────
   صفحة «من نحن» — تُلصق في صفحة بلوجر (وضع HTML)
   ──────────────────────────────────────────────── */
export const aboutPageCode = `<!-- ═══ صفحة من نحن — الصقها في صفحة بلوجر جديدة بوضع HTML ═══ -->
<div class="ufq-about" dir="rtl">
<style>
.ufq-about{--ab-brand:#0E8A6D;--ab-ink:#10241F;--ab-muted:#5F7770;--ab-line:#E2EAE7;--ab-soft:rgba(14,138,109,.08);--ab-amber:#F2B33D;font-family:'Tajawal',sans-serif;color:var(--ab-ink);line-height:2}
.ufq-about .ab-hero{text-align:center;padding:56px 20px 40px;background:linear-gradient(160deg,var(--ab-soft),transparent 65%);border-radius:22px;margin-bottom:38px}
.ufq-about .ab-badge{display:inline-block;background:var(--ab-soft);color:var(--ab-brand);font-weight:700;font-size:.85rem;padding:6px 18px;border-radius:99px;margin-bottom:16px}
.ufq-about h1{font-family:'Changa',sans-serif;font-size:2.3rem;margin:0 0 12px}
.ufq-about .ab-lead{max-width:640px;margin:0 auto;color:var(--ab-muted);font-size:1.08rem}
.ufq-about .ab-grid{display:grid;grid-template-columns:1.2fr 1fr;gap:22px;margin-bottom:38px}
.ufq-about .ab-card{border:1px solid var(--ab-line);border-radius:18px;padding:26px;background:#fff}
.ufq-about .ab-card h3{font-family:'Changa',sans-serif;margin:0 0 10px;font-size:1.2rem}
.ufq-about .ab-card p{color:var(--ab-muted);margin:0}
.ufq-about .ab-ico{width:46px;height:46px;border-radius:13px;background:var(--ab-soft);color:var(--ab-brand);display:grid;place-items:center;font-size:1.3rem;margin-bottom:14px}
.ufq-about .ab-stats{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-bottom:38px}
.ufq-about .ab-stat{background:var(--ab-ink);color:#fff;border-radius:16px;padding:22px 12px;text-align:center}
.ufq-about .ab-stat b{font-family:'Changa',sans-serif;font-size:1.7rem;color:var(--ab-amber);display:block}
.ufq-about .ab-stat span{font-size:.85rem;opacity:.75}
.ufq-about .ab-team{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;margin-bottom:38px}
.ufq-about .ab-member{text-align:center;border:1px solid var(--ab-line);border-radius:18px;padding:26px 14px;background:#fff}
.ufq-about .ab-ava{width:74px;height:74px;border-radius:50%;margin:0 auto 12px;background:linear-gradient(135deg,var(--ab-brand),var(--ab-amber));color:#fff;display:grid;place-items:center;font-family:'Changa',sans-serif;font-size:1.6rem;font-weight:800}
.ufq-about .ab-member h4{margin:0 0 4px;font-family:'Changa',sans-serif}
.ufq-about .ab-member span{color:var(--ab-muted);font-size:.85rem}
.ufq-about .ab-cta{background:linear-gradient(135deg,var(--ab-brand),#0B6B55);color:#fff;border-radius:22px;padding:34px;text-align:center}
.ufq-about .ab-cta h3{font-family:'Changa',sans-serif;font-size:1.5rem;margin:0 0 8px}
.ufq-about .ab-cta a{display:inline-block;margin-top:14px;background:#fff;color:var(--ab-brand);font-weight:800;padding:12px 30px;border-radius:12px;text-decoration:none}
@media(max-width:760px){.ufq-about .ab-grid,.ufq-about .ab-team{grid-template-columns:1fr}.ufq-about .ab-stats{grid-template-columns:repeat(2,1fr)}}
</style>

<section class="ab-hero">
  <span class="ab-badge">☀ تعرّف علينا</span>
  <h1>من نحن</h1>
  <p class="ab-lead">نحن فريق شغوف بالتقنية وصناعة المحتوى، نكتب لنُبسّط المفاهيم المعقدة ونساعد صنّاع المحتوى العرب على بناء مدوّنات تتصدّر نتائج البحث وتدرّ دخلاً مستداماً.</p>
</section>

<section class="ab-grid">
  <article class="ab-card">
    <div class="ab-ico">✦</div>
    <h3>رسالتنا</h3>
    <p>نؤمن أن المحتوى العربي يستحق جودة أعلى. لذلك ننتج شروحات عملية مدعومة بالتجربة الحقيقية، بلا حشو ولا وعود مبالغ فيها — فقط ما جرّبناه ونجح معنا.</p>
  </article>
  <article class="ab-card">
    <div class="ab-ico">◎</div>
    <h3>رؤيتنا</h3>
    <p>أن نكون المرجع الأول عربياً لكل ما يخص التدوين الاحترافي: من اختيار القالب المناسب، إلى السيو، إلى تحقيق الربح من أدسنس والتسويق بالعمولة.</p>
  </article>
</section>

<section class="ab-stats">
  <div class="ab-stat"><b>+350</b><span>مقالاً منشوراً</span></div>
  <div class="ab-stat"><b>+1.2M</b><span>قارئ شهرياً</span></div>
  <div class="ab-stat"><b>6</b><span>سنوات خبرة</span></div>
  <div class="ab-stat"><b>98%</b><span>رضا القرّاء</span></div>
</section>

<section class="ab-team">
  <article class="ab-member"><div class="ab-ava">أ</div><h4>[اسم الكاتب]</h4><span>المؤسس ورئيس التحرير</span></article>
  <article class="ab-member"><div class="ab-ava">س</div><h4>[اسم الكاتبة]</h4><span>محررة السيو والمحتوى</span></article>
  <article class="ab-member"><div class="ab-ava">م</div><h4>[اسم المطور]</h4><span>مطور القوالب والأدوات</span></article>
</section>

<section class="ab-cta">
  <h3>هل لديك سؤال أو اقتراح تعاون؟</h3>
  <p style="margin:0;opacity:.9">يسعدنا التواصل معك — نرد عادة خلال 48 ساعة.</p>
  <a href="mailto:contact@example.com">راسلنا الآن</a>
</section>
</div>`;

/* ────────────────────────────────────────────────
   صفحة «سياسة الخصوصية» — تُلصق في صفحة بلوجر
   ──────────────────────────────────────────────── */
export const privacyPageCode = `<!-- ═══ صفحة سياسة الخصوصية — الصقها في صفحة بلوجر جديدة بوضع HTML ═══ -->
<div class="ufq-privacy" dir="rtl">
<style>
.ufq-privacy{--pv-brand:#0E8A6D;--pv-ink:#10241F;--pv-muted:#5F7770;--pv-line:#E2EAE7;--pv-soft:rgba(14,138,109,.08);font-family:'Tajawal',sans-serif;color:var(--pv-ink);line-height:2.05;max-width:860px;margin:0 auto}
.ufq-privacy h1{font-family:'Changa',sans-serif;font-size:2.1rem;margin:34px 0 6px}
.ufq-privacy .pr-date{color:var(--pv-muted);font-size:.88rem;margin-bottom:26px}
.ufq-privacy .pr-note{background:var(--pv-soft);border-inline-start:4px solid var(--pv-brand);border-radius:0 14px 14px 0;padding:16px 20px;color:var(--pv-ink);margin-bottom:30px}
.ufq-privacy h2{font-family:'Changa',sans-serif;font-size:1.3rem;margin:30px 0 8px;display:flex;gap:10px;align-items:center}
.ufq-privacy h2 i{font-style:normal;width:32px;height:32px;border-radius:9px;background:var(--pv-brand);color:#fff;display:inline-grid;place-items:center;font-size:.9rem;flex-shrink:0}
.ufq-privacy p{color:var(--pv-muted);margin:0 0 12px}
.ufq-privacy ul{color:var(--pv-muted);padding-inline-start:22px;margin:0 0 14px}
.ufq-privacy a{color:var(--pv-brand);font-weight:700}
.ufq-privacy .pr-box{border:1px solid var(--pv-line);border-radius:16px;padding:22px;margin:16px 0}
</style>

<h1>سياسة الخصوصية</h1>
<p class="pr-date">آخر تحديث: [أدخل التاريخ]</p>

<div class="pr-note">
  خصوصيتك مهمة بالنسبة لنا في <b>[اسم المدونة]</b>. توضح هذه الصفحة أنواع المعلومات التي نجمعها، وكيف نستخدمها، وخياراتك المتاحة للتحكم بها. باستخدامك للمدونة فأنت توافق على ما ورد في هذه السياسة.
</div>

<h2><i>1</i> المعلومات التي نجمعها</h2>
<p>قد نجمع نوعين من المعلومات:</p>
<ul>
  <li><b>معلومات تلقائية:</b> نوع المتصفح، نظام التشغيل، الصفحات التي تزورها، مدة الزيارة، والدولة التقريبية — وذلك عبر ملفات تعريف الارتباط وأدوات التحليل.</li>
  <li><b>معلومات تقدّمها طوعاً:</b> مثل اسمك وبريدك الإلكتروني عند الاشتراك في النشرة أو مراسلتنا عبر نموذج الاتصال.</li>
</ul>

<h2><i>2</i> ملفات تعريف الارتباط (Cookies)</h2>
<p>تستخدم المدونة ملفات تعريف ارتباط لتحسين تجربة التصفح، وتذكر تفضيلاتك (كالوضع الليلي)، وقياس أداء المحتوى. يمكنك تعطيلها من إعدادات متصفحك في أي وقت دون أن يمنعك ذلك من تصفح الموقع.</p>

<h2><i>3</i> إعلانات جوجل أدسنس والطرف الثالث</h2>
<div class="pr-box">
  <p>نعرض إعلانات عبر <b>Google AdSense</b>، وقد يستخدم مورّدون خارجيون — وعلى رأسهم جوجل — ملفات تعريف ارتباط مثل <b>DART</b> لعرض إعلانات مبنية على زياراتك السابقة لهذه المدونة وللمواقع الأخرى.</p>
  <p>يمكنك تعطيل الإعلانات المخصصة من خلال <a href="https://www.google.com/settings/ads" rel="nofollow noopener" target="_blank">إعدادات إعلانات جوجل</a>، أو من موقع <a href="https://www.aboutads.info/choices/" rel="nofollow noopener" target="_blank">aboutads.info</a>.</p>
</div>

<h2><i>4</i> التحليلات</h2>
<p>نستخدم Google Analytics وأدوات مشابهة لفهم سلوك الزوار بشكل مجمّع ومجهول الهوية، بهدف تطوير المحتوى وتحسين سرعة الموقع. لا تربط هذه الأدوات هويتك الشخصية بأي من البيانات المجمعة.</p>

<h2><i>5</i> الروابط الخارجية</h2>
<p>قد تحتوي مقالاتنا على روابط لمواقع خارجية. نحن غير مسؤولين عن ممارسات الخصوصية لتلك المواقع، وننصحك بالاطلاع على سياساتها قبل تقديم أي بيانات لها.</p>

<h2><i>6</i> حماية المعلومات</h2>
<p>نتخذ تدابير تقنية وتنظيمية معقولة لحماية بياناتك، لكن لا توجد وسيلة نقل عبر الإنترنت آمنة بنسبة 100%، لذا لا يمكننا ضمان الأمان المطلق.</p>

<h2><i>7</i> حقوقك</h2>
<ul>
  <li>طلب الاطلاع على بياناتك الشخصية أو تصحيحها أو حذفها.</li>
  <li>الاعتراض على معالجة بياناتك أو تقييدها.</li>
  <li>سحب موافقتك في أي وقت عبر التواصل معنا.</li>
</ul>

<h2><i>8</i> خصوصية الأطفال</h2>
<p>المدونة غير موجهة للأطفال دون سن 13 عاماً، ولا نجمع عن قصد أي معلومات شخصية منهم. إن كنت وليّ أمر وتعتقد أن طفلك قدّم لنا بيانات، راسلنا لحذفها فوراً.</p>

<h2><i>9</i> التعديلات على هذه السياسة</h2>
<p>قد نحدّث هذه السياسة من وقت لآخر لمواكبة المتغيرات القانونية أو التقنية. سنشير دائماً إلى تاريخ آخر تحديث في أعلى الصفحة.</p>

<h2><i>10</i> تواصل معنا</h2>
<p>لأي استفسار بخصوص هذه السياسة: <a href="mailto:privacy@example.com">privacy@example.com</a></p>
</div>`;

/* ────────────────────────────────────────────────
   حزمة أكواد الميتا الكاملة
   ──────────────────────────────────────────────── */
export const metaCode = `<!-- ══════════════════════════════════════════════════════
     حزمة الميتا الكاملة — مدمجة بالفعل داخل قالب أُفُق
     استخدمها كمرجع أو ألصقها في <head> لأي منصة أخرى
     ▸ استبدل القيم بين [أقواس] ببيانات مدونتك
═══════════════════════════════════════════════════════ -->

<!-- ── 1) الأساسيات ── -->
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1" name="viewport"/>

<!-- ── 2) العنوان والوصف (الأهم في نتائج البحث) ── -->
<title>[عنوان الصفحة] | [اسم المدونة]</title>
<meta content="[وصف من 120–160 حرفاً يتضمن كلمتك المفتاحية الأساسية]" name="description"/>
<meta content="[كلمة1, كلمة2, كلمة3]" name="keywords"/>

<!-- ── 3) توجيهات الزحف والأرشفة ── -->
<meta content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" name="robots"/>
<meta content="ar" name="language"/>
<meta content="7 days" name="revisit-after"/>
<link href="[رابط الصفحة القانوني]" rel="canonical"/>

<!-- ── 4) التحقق من الملكية ── -->
<meta content="[رمز_مشرفي_المواقع]" name="google-site-verification"/>
<meta content="ca-pub-XXXXXXXXXXXXXXXX" name="google-adsense-account"/>

<!-- ── 5) Open Graph — معاينات فيسبوك وواتساب ولينكدإن ── -->
<meta content="[عنوان المقالة]" property="og:title"/>
<meta content="[الوصف]" property="og:description"/>
<meta content="[رابط_المقالة]" property="og:url"/>
<meta content="[اسم المدونة]" property="og:site_name"/>
<meta content="article" property="og:type"/>
<meta content="ar_AR" property="og:locale"/>
<meta content="[رابط_صورة_1200x630]" property="og:image"/>
<meta content="1200" property="og:image:width"/>
<meta content="630" property="og:image:height"/>

<!-- ── 6) Twitter / X Cards ── -->
<meta content="summary_large_image" name="twitter:card"/>
<meta content="[عنوان المقالة]" name="twitter:title"/>
<meta content="[الوصف]" name="twitter:description"/>
<meta content="[رابط_الصورة]" name="twitter:image"/>
<meta content="@حسابك" name="twitter:site"/>

<!-- ── 7) الهوية والأيقونات ── -->
<meta content="#0E8A6D" name="theme-color"/>
<link href="/favicon.ico" rel="icon" type="image/x-icon"/>
<link href="[رابط_أيقونة_180]" rel="apple-touch-icon"/>

<!-- ── 8) الأداء: اتصال مسبق بالموارد المهمة ── -->
<link href="https://fonts.googleapis.com" rel="preconnect"/>
<link crossorigin="" href="https://fonts.gstatic.com" rel="preconnect"/>
<link href="https://pagead2.googlesyndication.com" rel="preconnect"/>

<!-- ── 9) البيانات المنظمة Schema.org (JSON-LD) ── -->
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": "[اسم المدونة]",
  "url": "[https://yourblog.blogspot.com/]",
  "description": "[وصف المدونة]",
  "inLanguage": "ar",
  "potentialAction": {
    "@type": "SearchAction",
    "target": "[https://yourblog.blogspot.com/]search?q={search_term_string}",
    "query-input": "required name=search_term_string"
  }
}
</script>

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "[اسم المدونة]",
  "url": "[رابط المدونة]",
  "logo": "[رابط الشعار]",
  "sameAs": [
    "[رابط فيسبوك]",
    "[رابط إكس]",
    "[رابط يوتيوب]"
  ]
}
</script>

<!-- ── 10) لكل مقال: Schema من نوع BlogPosting ── -->
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "headline": "[عنوان المقال]",
  "description": "[مقتطف المقال]",
  "image": "[صورة المقال]",
  "datePublished": "[2025-01-01T09:00:00+03:00]",
  "dateModified": "[2025-01-05T10:30:00+03:00]",
  "author": { "@type": "Person", "name": "[اسم الكاتب]" },
  "publisher": { "@type": "Organization", "name": "[اسم المدونة]" },
  "mainEntityOfPage": "[رابط المقال]"
}
</script>`;

/* ────────────────────────────────────────────────
   حزمة أكواد إعلانات AdSense لكل المواضع
   ──────────────────────────────────────────────── */
export const adsCode = `<!-- ══════════════════════════════════════════════════════
     حزمة مواضع AdSense — 5 وحدات موزعة استراتيجياً
     ▸ استبدل ca-pub-XXXXXXXXXXXXXXXX بمعرّف حسابك
     ▸ استبدل كل SLOT_ID برقم الوحدة من حسابك في أدسنس
═══════════════════════════════════════════════════════ -->

<!-- ── السكربت الرئيسي (مرة واحدة داخل <head>) ── -->
<script async="async" crossorigin="anonymous"
  src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXXXXXXXX"></script>

<!-- ═══ الموضع ① : الهيدر — شريط علوي 728×90 متجاوب ═══
     يظهر أعلى كل الصفحات. الأعلى سعراً للنقرة عادة. -->
<div class="ad-slot ad-header">
  <ins class="adsbygoogle" style="display:block"
    data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"
    data-ad-slot="SLOT_ID_HEADER"
    data-ad-format="auto"
    data-full-width-responsive="true"></ins>
  <script>(adsbygoogle = window.adsbygoogle || []).push({});</script>
</div>

<!-- ═══ الموضع ② : بين المقالات — وحدة In-Feed ═══
     تندمج مع بطاقات المقالات بعد ثالث بطاقة. -->
<div class="ad-slot ad-infeed">
  <ins class="adsbygoogle" style="display:block"
    data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"
    data-ad-slot="SLOT_ID_INFEED"
    data-ad-format="fluid"
    data-ad-layout="in-feed"></ins>
  <script>(adsbygoogle = window.adsbygoogle || []).push({});</script>
</div>

<!-- ═══ الموضع ③ : داخل المقال — 336×280 ═══
     بعد صورة المقال مباشرة، أعلى نقطة انتباه للقارئ. -->
<div class="ad-slot ad-article">
  <ins class="adsbygoogle" style="display:block"
    data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"
    data-ad-slot="SLOT_ID_ARTICLE"
    data-ad-format="auto"
    data-full-width-responsive="true"></ins>
  <script>(adsbygoogle = window.adsbygoogle || []).push({});</script>
</div>

<!-- ═══ الموضع ④ : نهاية المقال ═══
     يلتقط القارئ الذي أنهى القراءة — مثالي لوحدات المحتوى المشابه (Matched Content) -->
<div class="ad-slot ad-end">
  <ins class="adsbygoogle" style="display:block"
    data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"
    data-ad-slot="SLOT_ID_END"
    data-ad-format="autorelaxed"></ins>
  <script>(adsbygoogle = window.adsbygoogle || []).push({});</script>
</div>

<!-- ═══ الموضع ⑤ : الشريط الجانبي — 300×250 ═══
     وحدة مستطيلة كلاسيكية تلاصق قائمة الأكثر قراءة. -->
<div class="ad-slot ad-sidebar">
  <ins class="adsbygoogle" style="display:block"
    data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"
    data-ad-slot="SLOT_ID_SIDEBAR"
    data-ad-format="auto"
    data-full-width-responsive="true"></ins>
  <script>(adsbygoogle = window.adsbygoogle || []).push({});</script>
</div>`;

export interface CodeAsset {
  id: string;
  num: string;
  filename: string;
  lang: string;
  title: string;
  desc: string;
  chips: string[];
  code: string;
}

export const codeAssets: CodeAsset[] = [
  {
    id: 'template',
    num: '01',
    filename: 'ufuq-blogger-template.xml',
    lang: 'Blogger XML',
    title: 'القالب الرئيسي الكامل',
    desc: 'قالب بلوجر كامل بهيكل Layouts v3 — ارفعه مباشرة من لوحة بلوجر (المظهر ← استعادة) بعد استبدال معرّف أدسنس. يتضمن كل أكواد السيو والوحدات الإعلانية والوضع الليلي.',
    chips: ['SEO كامل', 'Schema JSON-LD', '5 مواضع أدسنس', 'وضع ليلي', 'متجاوب', 'RTL'],
    code: bloggerTemplate,
  },
  {
    id: 'about',
    num: '02',
    filename: 'about-page.html',
    lang: 'HTML',
    title: 'صفحة «من نحن»',
    desc: 'أنشئ صفحة جديدة في بلوجر باسم "من نحن"، حوّل المحرر إلى وضع HTML والصق الكود. عدّل النصوص بين [الأقواس] ببياناتك.',
    chips: ['تصميم مضمّن', 'متجاوب', 'جاهزة للصق'],
    code: aboutPageCode,
  },
  {
    id: 'privacy',
    num: '03',
    filename: 'privacy-page.html',
    lang: 'HTML',
    title: 'صفحة «سياسة الخصوصية»',
    desc: 'صفحة خصوصية شاملة تغطي ملفات الارتباط وإعلانات أدسنس وحقوق المستخدمين — مطلوبة لقبول حسابك في Google AdSense. ألصقها بنفس الطريقة.',
    chips: ['متوافقة مع أدسنس', 'GDPR', '10 أقسام'],
    code: privacyPageCode,
  },
  {
    id: 'meta',
    num: '04',
    filename: 'meta-tags-bundle.html',
    lang: 'HTML',
    title: 'حزمة أكواد الميتا',
    desc: 'مرجع كامل لكل وسوم الميتا المستخدمة: الأساسيات، الزحف، التحقق، Open Graph، Twitter Cards، والبيانات المنظمة. مدمجة تلقائياً داخل القالب — استخدمها كمرجع أو لمنصات أخرى.',
    chips: ['Open Graph', 'Twitter Cards', 'Canonical', 'Schema.org'],
    code: metaCode,
  },
  {
    id: 'ads',
    num: '05',
    filename: 'adsense-slots.html',
    lang: 'HTML',
    title: 'حزمة مواضع AdSense',
    desc: 'أكواد الوحدات الإعلانية الخمس منفصلة مع السكربت الرئيسي — مفيدة إذا أردت تعديل المواضع أو إضافة وحدات إضافية يدوياً.',
    chips: ['Header 728×90', 'In-Feed', 'In-Article', 'Sidebar 300×250', 'Auto-relaxed'],
    code: adsCode,
  },
];

export function downloadAsset(filename: string, content: string) {
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}
