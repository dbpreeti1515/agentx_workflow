const GroqClient = require('./GroqClient');

class ClassificationAgent {
  constructor() {
    this.name = 'Classification Agent';
    this.groq = new GroqClient();
  }

  async classify(companyData) {
    console.log(`[${this.name}] Classifying company: ${companyData.name}`);

    const groqResult = await this.classifyWithGroq(companyData);
    const enrichedCompany = this.mergeGroqResult(companyData, groqResult);
    const { score, criteriaMatched } = this.scoreCompany(enrichedCompany);

    let fit = 'Low';
    if (score >= 5) fit = 'High';
    else if (score >= 3) fit = 'Medium';

    const sourceUrls = [...new Set((enrichedCompany.sourceUrls || []).filter(Boolean))];

    return {
      ...enrichedCompany,
      service: enrichedCompany.service || enrichedCompany.industry || 'Other',
      size: enrichedCompany.size || enrichedCompany.employeeSizeLabel || this.toSizeLabel(enrichedCompany.employeeCount),
      sizeValue: enrichedCompany.sizeValue || enrichedCompany.employeeCount || null,
      contactName: enrichedCompany.contactName || 'Decision maker pending',
      role: enrichedCompany.role || 'Collections / credit leadership',
      linkedin: enrichedCompany.linkedin || sourceUrls.find((url) => url.includes('linkedin.com')) || '',
      email: enrichedCompany.email || '',
      emailStatus: enrichedCompany.emailStatus || 'Unavailable',
      phone: enrichedCompany.phone || '',
      sourceUrls,
      notes: enrichedCompany.notes || groqResult?.notes || 'Classified from public source text. Contact details require verified enrichment.',
      icpScore: score,
      icpFit: fit,
      criteriaMatched,
      isVerifiedCompany: Boolean(enrichedCompany.website) && sourceUrls.length >= 2 && score >= 3,
    };
  }

  async classifyWithGroq(companyData) {
    if (!this.groq.isEnabled() || !companyData.websiteText) {
      return null;
    }

    try {
      return await this.groq.classifyCompany(companyData);
    } catch (error) {
      console.warn(`[${this.name}] Groq classification failed for ${companyData.name}: ${error.message}`);
      return null;
    }
  }

  mergeGroqResult(companyData, groqResult) {
    if (!groqResult) {
      return companyData;
    }

    return {
      ...companyData,
      service: groqResult.service && groqResult.service !== 'Other' ? groqResult.service : companyData.service,
      industry: groqResult.service && groqResult.service !== 'Other' ? groqResult.service : companyData.industry,
      employeeCount: Number.isFinite(groqResult.employeeCount) ? groqResult.employeeCount : companyData.employeeCount,
      employeeSizeLabel: groqResult.employeeSizeLabel || companyData.employeeSizeLabel,
      evidence: {
        ...(companyData.evidence || {}),
        b2bServices: Boolean(groqResult.isB2B),
        multiClientHandling: Boolean(groqResult.multiClientHandling),
        recoveryAsService: Boolean(groqResult.recoveryAsService),
        structuredWorkflows: Boolean(groqResult.structuredWorkflows),
      },
      notes: groqResult.notes || companyData.notes,
    };
  }

  scoreCompany(companyData) {
    let score = 0;
    const criteriaMatched = [];
    const evidence = companyData.evidence || {};

    if ((companyData.industry || companyData.service || '').match(/debt|collection|credit|recovery|legal|receivable|incasso|recouvrement|créance|creance|huissier|gerechtsdeurwaarder/i)) {
      score += 1;
      criteriaMatched.push('Industry Match');
    }

    if (companyData.employeeCount >= 10 && companyData.employeeCount <= 200) {
      score += 1;
      criteriaMatched.push('Size Match (10-200)');
    }

    if (evidence.b2bServices) {
      score += 1;
      criteriaMatched.push('B2B Focus');
    }

    if (evidence.multiClientHandling) {
      score += 1;
      criteriaMatched.push('Multi-client Handling');
    }

    if (evidence.recoveryAsService) {
      score += 1;
      criteriaMatched.push('Recovery as a Service');
    }

    if (evidence.structuredWorkflows) {
      score += 1;
      criteriaMatched.push('Structured Workflows');
    }

    return { score, criteriaMatched };
  }

  toSizeLabel(employeeCount) {
    if (!employeeCount) return 'Unknown';
    if (employeeCount <= 20) return '10-20';
    if (employeeCount <= 50) return '10-50';
    if (employeeCount <= 100) return '50-100';
    if (employeeCount <= 150) return '100-150';
    if (employeeCount <= 200) return '150-200';
    return '200+';
  }
}

module.exports = ClassificationAgent;
