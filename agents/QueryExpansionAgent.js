/**
 * Query Expansion Agent
 * Responsibility: Translate and expand search queries based on keywords and location.
 */

class QueryExpansionAgent {
  constructor() {
    this.name = "Query Expansion Agent";
    this.languages = {
      dutch: [
        "incassobureau",
        "debiteurenbeheer",
        "gerechtsdeurwaarder",
        "juridisch incasso"
      ],
      french: [
        "société de recouvrement",
        "recouvrement de créances",
        "huissier de justice",
        "gestion de créances"
      ],
      english: [
        "debt collection service",
        "credit management company",
        "receivables management",
        "legal recovery"
      ]
    };
  }

  async expand(keywords, location) {
    console.log(`[${this.name}] Expanding queries for keywords: ${keywords} in ${location}`);
    
    const queries = [];
    
    // Add explicitly provided keywords
    keywords.split(',').forEach(kw => {
      queries.push(`${kw.trim()} ${location}`);
    });

    // Add localized equivalents for Belgium
    if (location.toLowerCase().includes('belgium') || location.toLowerCase().includes('belgi')) {
      this.languages.dutch.forEach(kw => queries.push(`${kw} België`));
      this.languages.french.forEach(kw => queries.push(`${kw} Belgique`));
    }

    // High Intent B2B Queries
    const highIntent = [
      "B2B debt collection",
      "commercial debt recovery",
      "receivables management"
    ];
    
    highIntent.forEach(kw => queries.push(`${kw} ${location}`));

    return [...new Set(queries)];
  }
}

module.exports = QueryExpansionAgent;
