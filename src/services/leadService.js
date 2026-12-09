// ─────────────────────────────────────────────────────────────────────────────
// Webliix Public Lead Submission API Service
// ─────────────────────────────────────────────────────────────────────────────
// Unified zero-auth public REST service connecting public website forms
// to Spring Boot backend: /api/v1/public/leads
// ─────────────────────────────────────────────────────────────────────────────

import { resolveUrl } from '../config/apiConfig';

/**
 * Extract UTM parameters and attribution data from URL and browser context
 */
export function getAttributionData() {
  if (typeof window === 'undefined') return {};

  const params = new URLSearchParams(window.location.search);
  return {
    source: 'WEBSITE',
    page: window.location.pathname || '/',
    referrer: document.referrer || '',
    utmSource: params.get('utm_source') || '',
    utmMedium: params.get('utm_medium') || '',
    utmCampaign: params.get('utm_campaign') || '',
    utmTerm: params.get('utm_term') || '',
    utmContent: params.get('utm_content') || '',
  };
}

/**
 * Submit a public lead inquiry to Spring Boot backend
 * @param {Object} payload Lead form data
 * @returns {Promise<Object>} API response object
 */
export async function submitPublicLead(payload = {}) {
  const attribution = getAttributionData();

  const cleanName = (payload.name || payload.contactPerson || payload.fullName || 'Valued Client').trim().slice(0, 150);
  let cleanEmail = (payload.email || '').trim().toLowerCase().slice(0, 150);
  const cleanPhone = (payload.phone || payload.contactPhone || payload.mobile || '').trim().slice(0, 30);
  const cleanCompany = (payload.companyName || payload.company || payload.businessName || '').trim().slice(0, 150);
  const cleanService = (payload.serviceRequested || payload.service || payload.package || 'General Inquiry').trim().slice(0, 120);

  // If email is omitted on frontend (e.g. phone-first popup), generate a valid fallback address
  if (!cleanEmail || !cleanEmail.includes('@')) {
    const rawDigits = cleanPhone.replace(/[^0-9]/g, '');
    cleanEmail = `${rawDigits || 'inquiry_' + Date.now()}@customer.webliix.com`;
  }

  // Backend leads.requirements is TEXT — preserve full inquiry message cleanly up to 4000 chars
  const rawReq = (payload.requirements || payload.inquiry || payload.message || payload.feedback || 'Project consultation inquiry').trim();
  const cleanReq = rawReq.length > 4000 ? rawReq.slice(0, 3997) + '...' : rawReq;

  const requestBody = {
    name: cleanName,
    email: cleanEmail,
    phone: cleanPhone,
    companyName: cleanCompany || cleanName,
    serviceRequested: cleanService,
    requirements: cleanReq,
    estimatedBudget: payload.estimatedBudget || payload.budget || payload.price || null,
    honeypot: payload.honeypot || payload.botField || '',
    submissionTimestamp: payload.submissionTimestamp || undefined,
    humanCheckAnswer: payload.humanCheckAnswer !== undefined ? String(payload.humanCheckAnswer).trim() : undefined,
    humanCheckExpected: payload.humanCheckExpected !== undefined ? String(payload.humanCheckExpected).trim() : undefined,
    source: (payload.source || attribution.source || 'WEBSITE').slice(0, 60),
    page: (payload.page || attribution.page || '/').slice(0, 120),
    referrer: (payload.referrer || attribution.referrer || '').slice(0, 250),
    utmSource: (payload.utmSource || attribution.utmSource || '').slice(0, 60),
    utmMedium: (payload.utmMedium || attribution.utmMedium || '').slice(0, 60),
    utmCampaign: (payload.utmCampaign || attribution.utmCampaign || '').slice(0, 60),
    utmTerm: (payload.utmTerm || attribution.utmTerm || '').slice(0, 60),
    utmContent: (payload.utmContent || attribution.utmContent || '').slice(0, 60),
  };

  const endpoint = resolveUrl('/api/v1/public/leads');

  const res = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    },
    body: JSON.stringify(requestBody),
  });

  if (!res.ok) {
    let errMsg = `Server returned HTTP ${res.status}`;
    try {
      const errJson = await res.json();
      errMsg = errJson.message || errJson.error || errMsg;
    } catch (_) {}
    throw new Error(errMsg);
  }

  const json = await res.json();
  return json.data || json;
}

/**
 * Submit a job or strategic partner career application
 * Routes reliably to the backend public pipeline preserving full candidate notes
 * @param {Object} payload Career application form data
 * @returns {Promise<Object>} API response object
 */
export async function submitCareerApplication(payload = {}) {
  const jobTitle = (payload.jobTitle || payload.position || 'General Applicant').trim();
  const exp = (payload.experience || '1-3 Yrs').trim();
  const loc = (payload.location || 'Remote').trim();
  const portfolio = (payload.portfolioUrl || payload.resumeLink || 'Provided in CV').trim().slice(0, 300);
  const userMsg = (payload.message || '').trim().slice(0, 3000);

  const fullSummary = [
    `Position: ${jobTitle}`,
    `Experience: ${exp}`,
    `Location: ${loc}`,
    `Portfolio/CV: ${portfolio}`,
    userMsg ? `\nApplication Notes:\n${userMsg}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  return submitPublicLead({
    name: payload.name || payload.fullName,
    email: payload.email,
    phone: payload.phone,
    companyName: payload.applicationType === 'partner' ? 'Strategic Partner' : 'Job Applicant',
    serviceRequested: `Career: ${jobTitle}`.slice(0, 100),
    requirements: fullSummary,
    honeypot: payload.honeypot,
    submissionTimestamp: payload.submissionTimestamp,
    humanCheckAnswer: payload.humanCheckAnswer,
    humanCheckExpected: payload.humanCheckExpected,
    source: 'CAREERS_PAGE',
    page: '/careers',
  });
}
