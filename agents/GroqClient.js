const axios = require('axios');

class GroqClient {
  constructor() {
    this.apiKey = process.env.GROQ_API_KEY || process.env.GROQ_KEY || '';
    this.model = process.env.GROQ_MODEL || 'llama-3.3-70b-versatile';
    this.endpoint = 'https://api.groq.com/openai/v1/chat/completions';
  }

  isEnabled() {
    return Boolean(this.apiKey);
  }

  async classifyCompany(companyData) {
    if (!this.isEnabled()) {
      return null;
    }

    const prompt = [
      'Classify this company for a B2B lead generation tool.',
      'Return strict JSON only. Do not wrap it in markdown.',
      '',
      'ICP criteria:',
      '- debt collection, credit management, or legal recovery',
      '- 10 to 200 employees when source evidence is present',
      '- B2B services',
      '- multi-client handling',
      '- recovery offered as a service',
      '- CRM, portal, automation, or structured workflows',
      '',
      'Rules:',
      '- Do not invent personal emails, phone numbers, or employee counts.',
      '- If employee count is not present in the supplied text, use null.',
      '- Only infer service/ICP fit from supplied text.',
      '',
      'JSON shape:',
      '{"service":"Debt Collection|Credit Management|Legal Recovery|Other","employeeCount":number|null,"employeeSizeLabel":"10-50|50-100|100-150|150-200|Unknown","isB2B":boolean,"multiClientHandling":boolean,"recoveryAsService":boolean,"structuredWorkflows":boolean,"icpFit":"High|Medium|Low","notes":"short reason"}',
      '',
      `Company name: ${companyData.name || ''}`,
      `Website: ${companyData.website || ''}`,
      `Search title: ${companyData.searchTitle || ''}`,
      `Search snippet: ${companyData.searchSnippet || ''}`,
      `Website text: ${(companyData.websiteText || '').slice(0, 7000)}`,
    ].join('\n');

    const response = await axios.post(
      this.endpoint,
      {
        model: this.model,
        temperature: 0,
        response_format: { type: 'json_object' },
        messages: [
          {
            role: 'system',
            content: 'You extract conservative B2B lead data from public source text. You never fabricate missing data.',
          },
          { role: 'user', content: prompt },
        ],
      },
      {
        headers: {
          Authorization: `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json',
        },
        timeout: 30000,
      }
    );

    const content = response.data?.choices?.[0]?.message?.content || '{}';
    return JSON.parse(content);
  }
}

module.exports = GroqClient;
