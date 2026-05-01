const axios = require('axios');

const BLOCKED_HOST_PARTS = [
  'google.',
  'duckduckgo.',
  'bing.',
  'linkedin.com',
  'facebook.com',
  'instagram.com',
  'youtube.com',
  'twitter.com',
  'x.com',
];

class ScrapingAgent {
  constructor() {
    this.name = 'Scraping Agent';
    this.maxCompanies = Number(process.env.MAX_COMPANIES_PER_RUN || 30);
  }

  async scrape(queries) {
    console.log(`[${this.name}] Starting search for ${queries.length} queries...`);

    const liveCompanies = await this.scrapeLiveSearch(queries);
    if (liveCompanies.length > 0) {
      console.log(`[${this.name}] Found ${liveCompanies.length} live company candidates.`);
      return liveCompanies.slice(0, this.maxCompanies);
    }

    console.log(`[${this.name}] Live search returned no candidates. Using bundled seed data.`);
    return this.getSeedCompanies();
  }

  async scrapeLiveSearch(queries) {
    if (process.env.ENABLE_LIVE_SEARCH === 'false') {
      return [];
    }

    const candidates = [];
    const seenDomains = new Set();

    for (const query of queries.slice(0, 8)) {
      if (candidates.length >= this.maxCompanies) break;

      try {
        const results = process.env.SERPAPI_KEY
          ? await this.searchSerpApi(query)
          : await this.searchDuckDuckGo(query);
        for (const result of results) {
          if (candidates.length >= this.maxCompanies) break;

          const website = this.normalizeUrl(result.url);
          if (!website) continue;

          const domain = this.getDomain(website);
          if (!domain || seenDomains.has(domain) || this.isBlockedHost(domain)) continue;

          const websiteText = await this.fetchWebsiteText(website);
          if (!websiteText || websiteText.length < 300) continue;

          seenDomains.add(domain);
          candidates.push({
            id: domain,
            name: this.extractCompanyName(result.title, domain),
            website,
            country: this.countryFromQuery(query),
            location: this.countryFromQuery(query),
            sourceUrls: [website, result.sourceUrl],
            searchTitle: result.title,
            searchSnippet: result.snippet,
            websiteText,
          });
        }
      } catch (error) {
        console.warn(`[${this.name}] Search failed for "${query}": ${error.message}`);
      }
    }

    return candidates;
  }

  async searchSerpApi(query) {
    const searchPage = `https://www.google.com/search?q=${encodeURIComponent(query)}`;
    const response = await axios.get('https://serpapi.com/search.json', {
      timeout: 20000,
      params: {
        engine: 'google',
        q: query,
        api_key: process.env.SERPAPI_KEY,
        num: 20,
        gl: this.countryFromQuery(query) === 'Belgium' ? 'be' : undefined,
        hl: 'en',
      },
    });

    const organic = response.data?.organic_results || [];
    const local = response.data?.local_results?.places || [];

    return [
      ...organic.map((item) => ({
        url: item.link,
        title: item.title || '',
        snippet: item.snippet || '',
        sourceUrl: searchPage,
      })),
      ...local.map((item) => ({
        url: item.website,
        title: item.title || '',
        snippet: [item.type, item.address].filter(Boolean).join(' - '),
        sourceUrl: item.link || searchPage,
      })),
    ].filter((item) => item.url);
  }

  async searchDuckDuckGo(query) {
    const searchUrl = `https://html.duckduckgo.com/html/?q=${encodeURIComponent(query)}`;
    const response = await axios.get(searchUrl, {
      timeout: 15000,
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; AgentXLeadBot/1.0; +https://localhost)',
        Accept: 'text/html,application/xhtml+xml',
      },
    });

    const html = response.data || '';
    const blocks = html.match(/<div class="result[\s\S]*?<\/div>\s*<\/div>/g) || [];

    return blocks
      .map((block) => {
        const linkMatch = block.match(/<a[^>]+class="result__a"[^>]+href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/);
        if (!linkMatch) return null;

        const rawUrl = this.decodeHtml(linkMatch[1]);
        const url = this.extractDuckDuckGoTarget(rawUrl);
        const title = this.stripHtml(linkMatch[2]);
        const snippetMatch = block.match(/<a[^>]+class="result__snippet"[^>]*>([\s\S]*?)<\/a>|<div[^>]+class="result__snippet"[^>]*>([\s\S]*?)<\/div>/);
        const snippet = this.stripHtml(snippetMatch?.[1] || snippetMatch?.[2] || '');

        return { url, title, snippet, sourceUrl: searchUrl };
      })
      .filter(Boolean);
  }

  async fetchWebsiteText(website) {
    try {
      const response = await axios.get(website, {
        timeout: 12000,
        maxRedirects: 4,
        headers: {
          'User-Agent': 'Mozilla/5.0 (compatible; AgentXLeadBot/1.0; +https://localhost)',
          Accept: 'text/html,application/xhtml+xml',
        },
      });

      return this.stripHtml(response.data || '').slice(0, 12000);
    } catch (error) {
      console.warn(`[${this.name}] Website fetch failed for ${website}: ${error.message}`);
      return '';
    }
  }

  extractDuckDuckGoTarget(rawUrl) {
    try {
      const absoluteUrl = rawUrl.startsWith('//') ? `https:${rawUrl}` : rawUrl;
      const parsed = new URL(absoluteUrl);
      const uddg = parsed.searchParams.get('uddg');
      return uddg ? decodeURIComponent(uddg) : absoluteUrl;
    } catch {
      return rawUrl;
    }
  }

  normalizeUrl(url) {
    try {
      const parsed = new URL(url);
      if (!['http:', 'https:'].includes(parsed.protocol)) return null;
      parsed.hash = '';
      parsed.search = '';
      return `${parsed.protocol}//${parsed.hostname}${parsed.pathname === '/' ? '' : parsed.pathname}`;
    } catch {
      return null;
    }
  }

  getDomain(url) {
    try {
      return new URL(url).hostname.replace(/^www\./, '').toLowerCase();
    } catch {
      return '';
    }
  }

  isBlockedHost(domain) {
    return BLOCKED_HOST_PARTS.some((blockedPart) => domain.includes(blockedPart));
  }

  extractCompanyName(title, domain) {
    const cleanedTitle = title
      .split('|')[0]
      .split('-')[0]
      .replace(/\b(home|homepage|official site)\b/gi, '')
      .trim();

    if (cleanedTitle.length >= 3 && cleanedTitle.length <= 80) {
      return cleanedTitle;
    }

    return domain
      .split('.')[0]
      .replace(/[-_]/g, ' ')
      .replace(/\b\w/g, (char) => char.toUpperCase());
  }

  countryFromQuery(query) {
    if (/belg|belgi|belgique|belgië/i.test(query)) return 'Belgium';
    if (/netherlands|nederland/i.test(query)) return 'Netherlands';
    if (/france/i.test(query)) return 'France';
    if (/germany|deutschland/i.test(query)) return 'Germany';
    return 'Belgium';
  }

  stripHtml(html) {
    return this.decodeHtml(String(html))
      .replace(/<script[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style[\s\S]*?<\/style>/gi, ' ')
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  decodeHtml(value) {
    return String(value)
      .replace(/&amp;/g, '&')
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>');
  }

  getSeedCompanies() {
    return [
      {
        name: 'TCM Belgium',
        website: 'https://www.tcm.be',
        country: 'Belgium',
        location: 'Leuven',
        employeeCount: 30,
        industry: 'Debt Collection',
        sourceUrls: ['https://www.tcm.be', 'https://www.linkedin.com/company/tcm-belgium/'],
        evidence: { b2bServices: true, multiClientHandling: true, recoveryAsService: true, structuredWorkflows: false },
      },
      {
        name: 'Venturis',
        website: 'https://www.venturis.be',
        country: 'Belgium',
        location: 'Wavre',
        employeeCount: 75,
        industry: 'Credit Management',
        sourceUrls: ['https://www.venturis.be', 'https://www.linkedin.com/company/venturis-be/'],
        evidence: { b2bServices: true, multiClientHandling: true, recoveryAsService: false, structuredWorkflows: true },
      },
      {
        name: 'EOS Contentia Belgium',
        website: 'https://be.eos-solutions.com/',
        country: 'Belgium',
        location: 'Mouscron',
        employeeCount: 60,
        industry: 'Debt Recovery',
        sourceUrls: ['https://be.eos-solutions.com/', 'https://www.linkedin.com/company/eos-contentia-belgium/'],
        evidence: { b2bServices: true, multiClientHandling: true, recoveryAsService: true, structuredWorkflows: false },
      },
      {
        name: 'CMA - Credit Management & Advice',
        website: 'https://www.cmadvice.be',
        country: 'Belgium',
        location: 'Erembodegem',
        employeeCount: 15,
        industry: 'Credit Management',
        sourceUrls: ['https://www.cmadvice.be', 'https://www.linkedin.com/company/credit-management-&-advice/'],
        evidence: { b2bServices: true, multiClientHandling: false, recoveryAsService: true, structuredWorkflows: true },
      },
      {
        name: 'Advia',
        website: 'https://www.advia.be',
        country: 'Belgium',
        location: 'Hasselt',
        employeeCount: 25,
        industry: 'Credit Management',
        sourceUrls: ['https://www.advia.be', 'https://www.linkedin.com/company/advia/'],
        evidence: { b2bServices: true, multiClientHandling: false, recoveryAsService: false, structuredWorkflows: true },
      },
      {
        name: 'Fiducre',
        website: 'https://www.fiducre.be',
        country: 'Belgium',
        location: 'Brussels',
        employeeCount: 196,
        industry: 'Debt Recovery',
        sourceUrls: ['https://www.fiducre.be', 'https://www.linkedin.com/company/fiducre/'],
        evidence: { b2bServices: true, multiClientHandling: true, recoveryAsService: true, structuredWorkflows: true },
      },
      {
        name: 'Modero',
        website: 'https://www.modero.be',
        country: 'Belgium',
        location: 'Antwerp',
        employeeCount: 176,
        industry: 'Legal Recovery',
        sourceUrls: ['https://www.modero.be', 'https://www.linkedin.com/company/modero/'],
        evidence: { b2bServices: true, multiClientHandling: true, recoveryAsService: true, structuredWorkflows: false },
      },
      {
        name: 'Bierens Debt Recovery Lawyers',
        website: 'https://www.bierensgroup.com',
        country: 'Belgium',
        location: 'Antwerp',
        employeeCount: 115,
        industry: 'Legal Recovery',
        sourceUrls: ['https://www.bierensgroup.com', 'https://www.linkedin.com/company/bierens-debt-recovery-lawyers/'],
        evidence: { b2bServices: true, multiClientHandling: true, recoveryAsService: true, structuredWorkflows: false },
      },
    ];
  }
}

module.exports = ScrapingAgent;
