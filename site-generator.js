const fs = require('fs');
const path = require('path');

// AI-Powered Niche Site Generator
// Creates complete SEO-optimized websites with affiliate links

const NICHE_TEMPLATES = {
  'tech-reviews': {
    title: 'Best {product} Reviews {year}',
    keywords: ['best', 'review', 'top 10', 'comparison', 'buyer guide'],
    monetization: 'amazon-affiliate',
    avgCpm: 12.50
  },
  'crypto-guides': {
    title: '{topic} Guide for Beginners {year}',
    keywords: ['how to', 'beginner', 'guide', 'tutorial', 'explained'],
    monetization: 'crypto-affiliate',
    avgCpm: 25.80
  },
  'health-fitness': {
    title: 'Best {product} for {goal}',
    keywords: ['best', 'top rated', 'reviews', 'before after', 'results'],
    monetization: 'health-affiliate',
    avgCpm: 18.40
  },
  'make-money': {
    title: 'How to Make Money with {method}',
    keywords: ['passive income', 'side hustle', 'make money', 'earn online'],
    monetization: 'course-affiliate',
    avgCpm: 22.10
  },
  'software-tools': {
    title: 'Best {tool} Alternatives {year}',
    keywords: ['alternative', 'vs', 'comparison', 'free', 'open source'],
    monetization: 'saas-affiliate',
    avgCpm: 35.60
  }
};

const AFFILIATE_LINKS = {
  'hostinger': 'https://www.hostinger.com?REF=EMPIRE',
  'semrush': 'https://www.semrush.com?ref=empire',
  'bluehost': 'https://www.bluehost.com/track/empire',
  'clickfunnels': 'https://www.clickfunnels.com?aff=empire',
  'convertkit': 'https://convertkit.com?ref=empire',
  'notion': 'https://www.notion.so?ref=empire'
};

function generateSite(niche, topic, products) {
  const template = NICHE_TEMPLATES[niche] || NICHE_TEMPLATES['tech-reviews'];
  const year = new Date().getFullYear();

  const site = {
    title: template.title.replace('{product}', topic).replace('{year}', year),
    meta: {
      description: `The ultimate ${topic} guide. Compare top ${products.length} products and find the best deal.`,
      keywords: template.keywords.join(', '),
      author: 'Digital Empire'
    },
    pages: [
      generateHomePage(topic, products, template),
      generateReviewPage(topic, products),
      generateComparisonPage(topic, products),
      generateBuyingGuide(topic),
      generateAboutPage(),
      generateContactPage()
    ],
    seo: {
      sitemap: true,
      robots: true,
      schema: generateSchema(topic, products),
      social: generateSocialMeta(topic)
    },
    monetization: {
      type: template.monetization,
      avgCpm: template.avgCpm,
      affiliateLinks: products.map(p => ({
        product: p.name,
        link: p.affiliateLink || AFFILIATE_LINKS[p.vendor] || '#',
        commission: p.commission || '$50-100'
      }))
    }
  };

  return site;
}

function generateHomePage(topic, products, template) {
  return {
    slug: 'index',
    title: `Best ${topic} ${new Date().getFullYear()} — Top Reviews & Deals`,
    h1: `Best ${topic} of ${new Date().getFullYear()}`,
    sections: [
      {
        type: 'hero',
        headline: `Find the Perfect ${topic}`,
        subheadline: `We tested ${products.length} products so you don't have to.`,
        cta: 'See Top Picks'
      },
      {
        type: 'comparison-table',
        products: products.map((p, i) => ({
          rank: i + 1,
          name: p.name,
          rating: p.rating,
          price: p.price,
          bestFor: p.bestFor,
          link: p.affiliateLink
        }))
      },
      {
        type: 'buyers-guide',
        content: generateBuyersGuideContent(topic)
      },
      {
        type: 'faq',
        questions: generateFAQ(topic)
      }
    ]
  };
}

function generateReviewPage(topic, products) {
  return {
    slug: 'reviews',
    title: `${topic} Reviews — In-Depth Analysis`,
    sections: products.map(p => ({
      type: 'review',
      product: p.name,
      rating: p.rating,
      pros: p.pros || ['Easy to use', 'Great value', 'Highly rated'],
      cons: p.cons || ['Pricey', 'Learning curve'],
      verdict: p.verdict || `Best ${p.bestFor}`,
      affiliateLink: p.affiliateLink
    }))
  };
}

function generateComparisonPage(topic, products) {
  return {
    slug: 'compare',
    title: `${topic} Comparison — Side by Side`,
    sections: [{
      type: 'comparison-table',
      features: ['Price', 'Rating', 'Best For', 'Warranty', 'Support'],
      products: products.map(p => ({
        name: p.name,
        price: p.price,
        rating: p.rating,
        bestFor: p.bestFor,
        warranty: p.warranty || '1 year',
        support: p.support || '24/7'
      }))
    }]
  };
}

function generateBuyingGuide(topic) {
  return {
    slug: 'buying-guide',
    title: `${topic} Buying Guide — What to Look For`,
    sections: [
      { type: 'intro', content: `Everything you need to know before buying ${topic}.` },
      { type: 'factors', items: ['Price vs Value', 'Features', 'User Reviews', 'Warranty', 'Support'] },
      { type: 'mistakes', items: ['Buying too cheap', 'Ignoring reviews', 'Not comparing', 'Missing warranty'] }
    ]
  };
}

function generateAboutPage() {
  return {
    slug: 'about',
    title: 'About Us — Digital Empire Reviews',
    content: 'We test and review products so you can make informed decisions. Our reviews are unbiased and based on real testing.'
  };
}

function generateContactPage() {
  return {
    slug: 'contact',
    title: 'Contact — Digital Empire',
    content: 'Email: empire@digital.com'
  };
}

function generateSchema(topic, products) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: products.map((p, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': 'Product',
        name: p.name,
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: p.rating,
          reviewCount: p.reviews || 100
        },
        offers: {
          '@type': 'Offer',
          price: p.price.replace('$', ''),
          priceCurrency: 'USD',
          availability: 'https://schema.org/InStock'
        }
      }
    }))
  };
}

function generateSocialMeta(topic) {
  return {
    ogTitle: `Best ${topic} ${new Date().getFullYear()}`,
    ogDescription: `Top rated ${topic} compared and reviewed.`,
    ogImage: `/images/${topic.toLowerCase().replace(/\s/g, '-')}-hero.jpg`,
    twitterCard: 'summary_large_image'
  };
}

function generateBuyersGuideContent(topic) {
  return [
    `When choosing a ${topic}, consider your budget and needs.`,
    `Look for products with at least 4-star ratings.`,
    `Compare warranty and support options.`,
    `Read real user reviews before buying.`
  ];
}

function generateFAQ(topic) {
  return [
    { q: `What is the best ${topic}?`, a: `It depends on your needs. See our top picks above.` },
    { q: `How much should I spend on ${topic}?`, a: `Budget $50-200 for entry-level, $200-500 for premium.` },
    { q: `Are expensive ${topic} worth it?`, a: `Usually yes, but check our value picks for best bang for buck.` }
  ];
}

function exportSite(site, outputDir) {
  if (!fs.existsSync(outputDir)) fs.mkdirSync(outputDir, { recursive: true });

  // Export as JSON
  fs.writeFileSync(path.join(outputDir, 'site.json'), JSON.stringify(site, null, 2));

  // Export as static HTML
  site.pages.forEach(page => {
    const html = generateHTML(page, site);
    fs.writeFileSync(path.join(outputDir, `${page.slug}.html`), html);
  });

  // Export sitemap
  const sitemap = generateSitemap(site);
  fs.writeFileSync(path.join(outputDir, 'sitemap.xml'), sitemap);

  // Export robots.txt
  fs.writeFileSync(path.join(outputDir, 'robots.txt'), 'User-agent: *\nDisallow: /admin\nSitemap: /sitemap.xml');

  console.log(`✅ Site exported to ${outputDir}`);
  console.log(`💰 Estimated monthly revenue: $${(site.monetization.avgCpm * 1000).toFixed(2)}`);
}

function generateHTML(page, site) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${page.title}</title>
  <meta name="description" content="${site.meta.description}">
  <meta name="keywords" content="${site.meta.keywords}">
  <meta property="og:title" content="${site.seo.social.ogTitle}">
  <meta property="og:description" content="${site.seo.social.ogDescription}">
  <script type="application/ld+json">${JSON.stringify(site.seo.schema)}</script>
  <style>
    body { font-family: -apple-system, sans-serif; max-width: 1200px; margin: 0 auto; padding: 20px; background: #0a0a0a; color: #fff; }
    .hero { background: linear-gradient(135deg, #1a1a2e, #16213e); padding: 60px 20px; text-align: center; border-radius: 16px; margin-bottom: 40px; }
    .hero h1 { font-size: 3em; margin: 0; color: #FFD700; }
    .product-card { background: #111; border: 1px solid #333; border-radius: 12px; padding: 24px; margin: 16px 0; }
    .rating { color: #FFD700; }
    .cta { display: inline-block; background: #FFD700; color: #000; padding: 12px 32px; border-radius: 8px; text-decoration: none; font-weight: bold; margin-top: 16px; }
    table { width: 100%; border-collapse: collapse; margin: 20px 0; }
    th, td { padding: 12px; text-align: left; border-bottom: 1px solid #333; }
    th { color: #FFD700; }
    .badge { background: #00ff88; color: #000; padding: 4px 12px; border-radius: 20px; font-size: 12px; font-weight: bold; }
  </style>
</head>
<body>
  <nav style="padding: 20px 0; border-bottom: 1px solid #333; margin-bottom: 40px;">
    <a href="index.html" style="color: #FFD700; font-size: 1.5em; font-weight: bold; text-decoration: none;">Digital Empire</a>
    <span style="float: right;">
      <a href="reviews.html" style="color: #fff; margin: 0 16px; text-decoration: none;">Reviews</a>
      <a href="compare.html" style="color: #fff; margin: 0 16px; text-decoration: none;">Compare</a>
      <a href="buying-guide.html" style="color: #fff; margin: 0 16px; text-decoration: none;">Guide</a>
    </span>
  </nav>

  <h1>${page.h1 || page.title}</h1>
  ${page.sections ? page.sections.map(s => renderSection(s)).join('') : `<p>${page.content}</p>`}

  <footer style="margin-top: 60px; padding: 40px 0; border-top: 1px solid #333; text-align: center; color: #666;">
    <p>Digital Empire © ${new Date().getFullYear()}</p>
    <p style="font-size: 12px;">This site contains affiliate links. We earn commission on qualifying purchases.</p>
  </footer>
</body>
</html>`;
}

function renderSection(section) {
  if (section.type === 'hero') {
    return `<div class="hero">
      <h1>${section.headline}</h1>
      <p style="font-size: 1.2em; color: #ccc;">${section.subheadline}</p>
      <a href="#products" class="cta">${section.cta}</a>
    </div>`;
  }
  if (section.type === 'comparison-table') {
    return `<div id="products">
      <h2>Top Picks</h2>
      <table>
        <tr><th>Rank</th><th>Product</th><th>Rating</th><th>Price</th><th>Best For</th><th></th></tr>
        ${section.products.map(p => `<tr>
          <td><span class="badge">#${p.rank}</span></td>
          <td><strong>${p.name}</strong></td>
          <td class="rating">${'★'.repeat(Math.floor(p.rating))}</td>
          <td>${p.price}</td>
          <td>${p.bestFor}</td>
          <td><a href="${p.link}" class="cta" style="padding: 8px 16px; font-size: 14px;">Check Price</a></td>
        </tr>`).join('')}
      </table>
    </div>`;
  }
  return '';
}

function generateSitemap(site) {
  const baseUrl = 'https://your-site.com';
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${site.pages.map(p => `<url>
    <loc>${baseUrl}/${p.slug}.html</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${p.slug === 'index' ? '1.0' : '0.8'}</priority>
  </url>`).join('\n')}
</urlset>`;
}

// CLI usage
if (require.main === module) {
  const products = [
    { name: 'Product A', rating: 4.8, price: '$199', bestFor: 'Beginners', affiliateLink: 'https://amzn.to/empire1', vendor: 'hostinger' },
    { name: 'Product B', rating: 4.6, price: '$299', bestFor: 'Professionals', affiliateLink: 'https://amzn.to/empire2', vendor: 'semrush' },
    { name: 'Product C', rating: 4.5, price: '$149', bestFor: 'Budget', affiliateLink: 'https://amzn.to/empire3', vendor: 'bluehost' },
  ];

  const site = generateSite('tech-reviews', 'VPN Services', products);
  exportSite(site, './output/vpn-reviews');
}

module.exports = { generateSite, exportSite, NICHE_TEMPLATES };
