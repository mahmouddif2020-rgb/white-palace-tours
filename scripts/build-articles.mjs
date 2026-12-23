// Build-time article assembly.
//
// The 13 article files in public/ stay as the editorial source. This script
// runs after `vite build` and the React prerender, and rewrites the copies in
// dist/ so the initial HTML already contains:
//   - the shared homepage header/footer (templates/shared-*.html, one source)
//   - a visible breadcrumb and matching BreadcrumbList JSON-LD
//   - the extra FAQs below, visible and in the existing FAQPage block
//   - an "اقرأ كمان" card section replacing the old text line
// It also fills dist/articles.html with grouped cards read from each
// article's own title and meta description.
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const dist = path.join(root, 'dist');
const SITE = 'https://www.whitepalacetours.com';
const ADDRESS = '1363 شارع الخزان، المجاورة السادسة، الحي الرابع، مدينة 6 أكتوبر، الجيزة';
const GTM = '<script async src="https://www.googletagmanager.com/gtm.js?id=GTM-PDVDMM6P"></script>';

const header = fs.readFileSync(path.join(root, 'templates/shared-header.html'), 'utf8');
const footer = fs.readFileSync(path.join(root, 'templates/shared-footer.html'), 'utf8');
const sharedCss = fs.readFileSync(path.join(root, 'templates/shared-layout.css'), 'utf8');

const GROUPS = [
  ['العمرة والحج', ['as3ar-el-omra-2026', 'awraq-el-omra-2026', 'farq-4-5-nogoum-2026', 'fanadeq-makkah-al-harram-2026', 'omra-ragab-2026', 'omra-ramadan-2026', 'sharika-omra-morakhasa-2026']],
  ['تذاكر الطيران', ['se3r-cairo-jeddah-2026', 'hagz-tazkara-rakhisa-2026']],
  ['السياحة وشهر العسل', ['sharm-el-sheikh-2026', 'shahr-el-asal-maldives-2026']],
  ['رحلات الشركات', ['rahalat-el-sharikat-2026']],
  ['التأشيرات', ['tashirat-el-baqat-2026']],
];

const READ_MORE = {
  'as3ar-el-omra-2026': ['farq-4-5-nogoum-2026', 'fanadeq-makkah-al-harram-2026', 'awraq-el-omra-2026'],
  'awraq-el-omra-2026': ['as3ar-el-omra-2026', 'sharika-omra-morakhasa-2026', 'omra-ragab-2026'],
  'farq-4-5-nogoum-2026': ['fanadeq-makkah-al-harram-2026', 'as3ar-el-omra-2026', 'omra-ramadan-2026'],
  'fanadeq-makkah-al-harram-2026': ['farq-4-5-nogoum-2026', 'as3ar-el-omra-2026', 'omra-ramadan-2026'],
  'omra-ragab-2026': ['omra-ramadan-2026', 'awraq-el-omra-2026', 'farq-4-5-nogoum-2026'],
  'omra-ramadan-2026': ['fanadeq-makkah-al-harram-2026', 'omra-ragab-2026', 'sharika-omra-morakhasa-2026'],
  'sharika-omra-morakhasa-2026': ['as3ar-el-omra-2026', 'awraq-el-omra-2026', 'fanadeq-makkah-al-harram-2026'],
  'se3r-cairo-jeddah-2026': ['hagz-tazkara-rakhisa-2026', 'as3ar-el-omra-2026', 'rahalat-el-sharikat-2026'],
  'hagz-tazkara-rakhisa-2026': ['se3r-cairo-jeddah-2026', 'sharm-el-sheikh-2026', 'shahr-el-asal-maldives-2026'],
  'sharm-el-sheikh-2026': ['shahr-el-asal-maldives-2026', 'rahalat-el-sharikat-2026', 'hagz-tazkara-rakhisa-2026'],
  'shahr-el-asal-maldives-2026': ['sharm-el-sheikh-2026', 'hagz-tazkara-rakhisa-2026'],
  'rahalat-el-sharikat-2026': ['sharm-el-sheikh-2026', 'hagz-tazkara-rakhisa-2026', 'as3ar-el-omra-2026'],
  'tashirat-el-baqat-2026': ['awraq-el-omra-2026', 'sharika-omra-morakhasa-2026', 'as3ar-el-omra-2026'],
};

const EXTRA_FAQS = {
  'as3ar-el-omra-2026': [
    ['أنهي أرخص في العمرة: الغرفة الرباعية ولا الثنائية؟', 'الرباعية أرخص للفرد، لأن تكلفة الغرفة بتتقسم على عدد أكبر. الثنائية أغلى، بس فيها خصوصية أكتر.'],
    ['إزاي أقلل تكلفة العمرة؟', 'احجز بدري، وابعد عن رجب ورمضان لو ميعادك مرن، واختار البرنامج الاقتصادي أو 4 نجوم بغرفة رباعية.'],
  ],
  'awraq-el-omra-2026': [
    ['الصورة الشخصية للعمرة لازم تكون إزاي؟', 'صورة حديثة بخلفية بيضاء.'],
    ['لازم أحجز الطيران والفندق بنفسي؟', 'لأ. لو حاجز برنامج عمرة معانا، بنرتب الطيران وفنادق مكة والمدينة والانتقالات الداخلية.'],
  ],
  'farq-4-5-nogoum-2026': [
    ['مين يناسبه برنامج 5 نجوم أكتر؟', 'كبار السن، والعائلات اللي معاها أطفال، واللي عنده صعوبة في المشي، لأن فنادقه غالبًا أقرب للحرم.'],
    ['إمتى يكون برنامج 4 نجوم اختيار كويس؟', 'لو صحتك كويسة وتقدر تمشي مسافة قصيرة، وعايز توازن بين السعر والراحة، خصوصًا في الأوقات الهادية.'],
  ],
  'fanadeq-makkah-al-harram-2026': [
    ['أسأل عن إيه قبل ما أحجز فندق في مكة؟', 'اسأل عن مدة المشي للحرم، وهل الطريق فيه مطالع، والوجبات والانتقالات المشمولة، ومكان فندق المدينة كمان.'],
    ['أحجز فندق قريب من الحرم إمتى؟', 'احجز بدري، خصوصًا في رجب ورمضان، لأن الفنادق القريبة بتخلص الأول.'],
  ],
  'omra-ragab-2026': [
    ['الأوراق المطلوبة لعمرة رجب مختلفة؟', 'لأ، هي نفس الأوراق: جواز سفر ساري، وصورة شخصية، وشهادة تطعيم.'],
    ['عمرة رجب أغلى من باقي السنة؟', 'غالبًا أيوه، لأن رجب موسم عليه طلب كبير. الحجز بدري بيديك اختيارات أكتر.'],
  ],
  'omra-ramadan-2026': [
    ['أسافر أول رمضان ولا في العشر الأواخر؟', 'أول رمضان أو نصه زحمته أقل. العشر الأواخر عليها أكبر طلب، وبرامجها بتخلص بدري.'],
    ['الأوراق المطلوبة لعمرة رمضان إيه؟', 'جواز سفر ساري 6 شهور على الأقل من تاريخ السفر، وصورة حديثة بخلفية بيضاء، وشهادة تطعيم الحمى الشوكية.'],
  ],
  'sharika-omra-morakhasa-2026': [
    ['برنامج العمرة المكتوب لازم يكون فيه إيه؟', 'اسم الفندق وبعده عن الحرم، وعدد الليالي في مكة والمدينة، والطيران، والانتقالات، وإيه المشمول وإيه مش مشمول.'],
    ['ينفع أحول فلوس العمرة على حساب شخص؟', 'بلاش تحول لشخص من غير ورق. اطلب إيصال دفع رسمي باسم الشركة.'],
  ],
  'se3r-cairo-jeddah-2026': [
    ['أنهي أيام أرخص للسفر من القاهرة لجدة؟', 'نص الأسبوع غالبًا أرخص من الخميس والجمعة. قارن كذا تاريخ قبل ما تحجز.'],
    ['سعر التذكرة بيشمل الشنط؟', 'مش دايمًا. بعض الشركات الاقتصادية بتحسب الشنط والوجبات لوحدها، فاسأل عن السعر الشامل.'],
  ],
  'hagz-tazkara-rakhisa-2026': [
    ['الترانزيت أرخص من الطيران المباشر؟', 'ممكن يكون أرخص، بس بياخد وقت أطول وبيتعب أكتر مع كبار السن والأطفال.'],
    ['لو مسافر عمرة، أحجز التذكرة لوحدها؟', 'قارن الأول بسعر البرنامج الكامل اللي فيه الطيران والفندق والانتقالات، لأنه غالبًا أوفر.'],
  ],
  'sharm-el-sheikh-2026': [
    ['إمتى أحسن وقت أسافر شرم الشيخ؟', 'من أواخر الخريف لبداية الربيع الجو معتدل، بس ده موسم الذروة. في الصيف الجو حر والأسعار غالبًا أقل.'],
    ['الإقامة الشاملة ولا نص إقامة في شرم؟', 'الشاملة أنسب لو هتقضي أغلب وقتك في الفندق. نص الإقامة أنسب لو هتخرج وتاكل بره كتير.'],
  ],
  'shahr-el-asal-maldives-2026': [
    ['إزاي هوصل من مطار ماليه للمنتجع؟', 'بطيارة مائية أو قارب سريع حسب مكان الجزيرة. اسأل لو الانتقال مشمول في السعر، لأن الطيارة المائية بتشتغل بالنهار بس.'],
    ['أسافر المالديف كام ليلة في شهر العسل؟', 'أغلب رحلات شهر العسل من 5 لـ 7 ليالي. كل ليلة زيادة بتزود التكلفة.'],
  ],
  'rahalat-el-sharikat-2026': [
    ['أبعت لكم إيه عشان أطلب عرض لرحلة شركة؟', 'عدد المسافرين، والوجهة، وميعاد السفر التقريبي، وهدف الرحلة.'],
    ['ينفع الشركة تنظم عمرة جماعية لموظفيها؟', 'أيوه. ابعت لنا عدد الموظفين والميعاد المناسب، وهنرتب لك البرنامج والسعر.'],
  ],
  // tashirat-el-baqat-2026: no extra FAQs yet, waiting on manager confirmation.
};

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const stripTags = (s) => s.replace(/<[^>]+>/g, '').trim();

function readArticle(slug) {
  const file = path.join(dist, `${slug}.html`);
  const html = fs.readFileSync(file, 'utf8');
  const title = stripTags(html.match(/<title>([\s\S]*?)<\/title>/)?.[1] ?? slug);
  const h1 = stripTags(html.match(/<h1>([\s\S]*?)<\/h1>/)?.[1] ?? title);
  const description = html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? '';
  return {slug, file, html, title, h1, description};
}

const slugs = GROUPS.flatMap(([, items]) => items);
const articles = new Map(slugs.map((slug) => [slug, readArticle(slug)]));

function jsonLdBlocks(html) {
  return [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
}

function transformArticle(article) {
  let html = article.html;
  const url = `${SITE}/${article.slug}.html`;

  // Tracking: same GTM container as the homepage.
  if (!html.includes('GTM-PDVDMM6P')) {
    html = html.replace(/<head>/, `<head>\n${GTM}`);
  }
  // Cairo font, same family the homepage uses.
  if (!html.includes('family=Cairo')) {
    html = html.replace(
      '</head>',
      '<link rel="preconnect" href="https://fonts.googleapis.com">\n<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n<link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">\n</head>',
    );
  }
  // Shared layout CSS from the one source file.
  if (!html.includes('data-wp-shared-layout')) {
    html = html.replace('</head>', `<style data-wp-shared-layout>\n${sharedCss}\n</style>\n</head>`);
  }

  // Extra FAQs: visible text and the existing FAQPage block, same wording.
  const extra = EXTRA_FAQS[article.slug] ?? [];
  for (const block of jsonLdBlocks(html)) {
    let data;
    try { data = JSON.parse(block[1]); } catch { continue; }
    if (data['@type'] === 'FAQPage') {
      const names = new Set(data.mainEntity.map((q) => q.name));
      for (const [q, a] of extra) {
        if (!names.has(q)) {
          data.mainEntity.push({'@type': 'Question', name: q, acceptedAnswer: {'@type': 'Answer', text: a}});
        }
      }
      html = html.replace(block[0], `<script type="application/ld+json">${JSON.stringify(data)}</script>`);
    }
    if (data['@type'] === 'BreadcrumbList') {
      data.itemListElement = [
        {'@type': 'ListItem', position: 1, name: 'الرئيسية', item: `${SITE}/`},
        {'@type': 'ListItem', position: 2, name: 'المقالات', item: `${SITE}/articles.html`},
        {'@type': 'ListItem', position: 3, name: article.h1, item: url},
      ];
      html = html.replace(block[0], `<script type="application/ld+json">${JSON.stringify(data)}</script>`);
    }
  }

  // Shared header/footer replace the old purple header and short footer.
  html = html.replace(/<header>[\s\S]*?<\/header>/, header);
  html = html.replace(/<footer>[\s\S]*?<\/footer>/, footer);

  // Visible breadcrumb replaces the old back link.
  const breadcrumb = `<nav class="wp-breadcrumb" aria-label="مسار التنقل"><a href="/">الرئيسية</a><span>/</span><a href="/articles.html">المقالات</a><span>/</span>${esc(article.h1)}</nav>`;
  if (/<a class="back"[^>]*>[\s\S]*?<\/a>/.test(html)) {
    html = html.replace(/<a class="back"[^>]*>[\s\S]*?<\/a>/, breadcrumb);
  } else {
    html = html.replace(/<main>/, `${breadcrumb}\n<main>`);
  }

  // Drop the old "مقالات تانية ممكن تفيدك" text line wherever it sits.
  html = html.replace(/<p>مقالات تانية ممكن تفيدك:[\s\S]*?<\/p>\n?/g, '');

  // Visible extra FAQs, after the current ones and before the CTA.
  const faqHtml = extra
    .filter(([q]) => !html.includes(`<h3>${esc(q)}</h3>`))
    .map(([q, a]) => `<h3>${esc(q)}</h3>\n<p>${esc(a)}</p>`)
    .join('\n');

  // "اقرأ كمان" cards.
  const cards = (READ_MORE[article.slug] ?? [])
    .map((slug) => {
      const target = articles.get(slug);
      return `<a class="wp-read-card" href="/${slug}.html">${esc(target.h1)}</a>`;
    })
    .join('\n');
  const readMore = `<section class="wp-read-more">\n<h2>اقرأ كمان</h2>\n<div class="wp-read-grid">\n${cards}\n</div>\n<a class="wp-all-articles" href="/articles.html">كل المقالات</a>\n</section>`;

  const insertion = [faqHtml, readMore].filter(Boolean).join('\n');
  if (!html.includes('<section class="wp-read-more">')) {
    if (html.includes('<div class="cta">')) {
      html = html.replace('<div class="cta">', `${insertion}\n<div class="cta">`);
    } else {
      html = html.replace('</main>', `${insertion}\n</main>`);
    }
  }

  // One visible address format everywhere on the page.
  html = html
    .replaceAll('1363 شارع الخزان، المجاورة السادسة، الحي الرابع، 6 أكتوبر، الجيزة', ADDRESS)
    .replaceAll('1363 ش الخزان، المجاورة السادسة، الحي الرابع، 6 أكتوبر', ADDRESS)
    .replaceAll('1363 شارع الخزان، الحي الرابع، مدينة 6 أكتوبر، الجيزة', ADDRESS);

  fs.writeFileSync(article.file, html);
  console.log(`article assembled: ${article.slug}.html`);
}

for (const article of articles.values()) transformArticle(article);

// /articles.html: grouped cards from each article's title + meta description.
{
  const file = path.join(dist, 'articles.html');
  let html = fs.readFileSync(file, 'utf8');
  if (!html.includes('GTM-PDVDMM6P')) html = html.replace(/<head>/, `<head>\n${GTM}`);
  if (!html.includes('data-wp-shared-layout')) {
    html = html.replace('</head>', `<style data-wp-shared-layout>\n${sharedCss}\n</style>\n</head>`);
  }

  const groupsHtml = GROUPS.map(([heading, items]) => {
    const cards = items
      .map((slug) => {
        const a = articles.get(slug);
        return `<article class="wp-article-card"><h3><a href="/${slug}.html">${esc(a.h1)}</a></h3><p>${esc(a.description)}</p></article>`;
      })
      .join('\n');
    return `<section>\n<h2>${esc(heading)}</h2>\n<div class="wp-card-grid">\n${cards}\n</div>\n</section>`;
  }).join('\n');

  const collection = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${SITE}/articles.html`,
    url: `${SITE}/articles.html`,
    name: 'مقالات ونصايح السفر والعمرة | وايت بالاس للسياحة',
    description: 'دليلك للعمرة وتذاكر الطيران والسياحة من مصر: الأوراق المطلوبة، اختيار الفندق، مواعيد المواسم، ونصايح الحجز من وايت بالاس للسياحة.',
    inLanguage: 'ar',
    publisher: {'@id': `${SITE}/#organization`},
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: slugs.map((slug, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: articles.get(slug).h1,
        url: `${SITE}/${slug}.html`,
      })),
    },
  };
  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {'@type': 'ListItem', position: 1, name: 'الرئيسية', item: `${SITE}/`},
      {'@type': 'ListItem', position: 2, name: 'المقالات', item: `${SITE}/articles.html`},
    ],
  };

  html = html
    .replace('<!--WP_COLLECTION_SCHEMA-->', `<script type="application/ld+json">\n${JSON.stringify(collection, null, 2)}\n</script>`)
    .replace('<!--WP_BREADCRUMB_SCHEMA-->', `<script type="application/ld+json">\n${JSON.stringify(breadcrumb, null, 2)}\n</script>`)
    .replace('<!--WP_SHARED_HEADER-->', header)
    .replace('<!--WP_ARTICLE_GROUPS-->', groupsHtml)
    .replace('<!--WP_SHARED_FOOTER-->', footer);

  fs.writeFileSync(file, html);
  console.log(`articles index assembled: ${slugs.length} cards`);
}

// /faq.html: same shared header/footer/CSS/GTM injection.
{
  const file = path.join(dist, 'faq.html');
  let html = fs.readFileSync(file, 'utf8');
  if (!html.includes('GTM-PDVDMM6P')) html = html.replace(/<head>/, `<head>\n${GTM}`);
  if (!html.includes('data-wp-shared-layout')) {
    html = html.replace('</head>', `<style data-wp-shared-layout>\n${sharedCss}\n</style>\n</head>`);
  }
  html = html
    .replace('<!--WP_SHARED_HEADER-->', header)
    .replace('<!--WP_SHARED_FOOTER-->', footer);
  fs.writeFileSync(file, html);
  console.log('faq page assembled');
}
