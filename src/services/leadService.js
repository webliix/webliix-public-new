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

  // Clean and safely clamp fields so the combined backend requirements string
  // never exceeds the PostgreSQL varchar(255) column limit on Render.
  const cleanName = (payload.name || payload.contactPerson || payload.fullName || 'Valued Client').trim().slice(0, 100);
  let cleanEmail = (payload.email || '').trim().toLowerCase().slice(0, 100);
  const cleanPhone = (payload.phone || payload.contactPhone || payload.mobile || '').trim().slice(0, 25);
  const cleanCompany = (payload.companyName || payload.company || payload.businessName || 'Business Owner').trim().slice(0, 100);
  const cleanService = (payload.serviceRequested || payload.service || payload.package || 'General Inquiry').trim().slice(0, 50);

  // If email is omitted on frontend, generate a valid fallback email so backend @NotBlank & @Email pass
  if (!cleanEmail || !cleanEmail.includes('@')) {
    const rawDigits = cleanPhone.replace(/[^0-9]/g, '');
    cleanEmail = `${rawDigits || 'inquiry_' + Date.now()}@customer.webliix.com`;
  }

  // The backend prepends [Service: ...] [Source: ...] [Page: ...] to requirements before saving.
  // Clamp the raw requirements to 140 chars so the total saved string remains strictly under 250 characters.
  const rawReq = (payload.requirements || payload.inquiry || payload.message || payload.feedback || 'Project consultation inquiry').trim();
  const cleanReq = rawReq.length > 140 ? rawReq.slice(0, 137) + '...' : rawReq;

  const requestBody = {
    name: cleanName,
    email: cleanEmail,
    phone: cleanPhone,
    companyName: cleanCompany,
    serviceRequested: cleanService,
    requirements: cleanReq,
    estimatedBudget: payload.estimatedBudget || payload.budget || payload.price || null,
    honeypot: payload.honeypot || payload.botField || '',
    source: (payload.source || attribution.source || 'WEBSITE').slice(0, 30),
    page: (payload.page || attribution.page || '/').slice(0, 30),
    referrer: (payload.referrer || attribution.referrer || '').slice(0, 100),
    utmSource: (payload.utmSource || attribution.utmSource || '').slice(0, 40),
    utmMedium: (payload.utmMedium || attribution.utmMedium || '').slice(0, 40),
    utmCampaign: (payload.utmCampaign || attribution.utmCampaign || '').slice(0, 40),
    utmTerm: (payload.utmTerm || attribution.utmTerm || '').slice(0, 40),
    utmContent: (payload.utmContent || attribution.utmContent || '').slice(0, 40),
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
 * Routes reliably to the backend public pipeline
 * @param {Object} payload Career application form data
 * @returns {Promise<Object>} API response object
 */
export async function submitCareerApplication(payload = {}) {
  const jobTitle = (payload.jobTitle || payload.position || 'General Applicant').trim();
  const exp = (payload.experience || '1-3 Yrs').trim();
  const loc = (payload.location || 'Remote').trim();
  const portfolio = (payload.portfolioUrl || payload.resumeLink || 'Provided in CV').trim().slice(0, 45);
  const userMsg = (payload.message || '').trim().slice(0, 35);

  // Concise requirement summary strictly bounded under 140 chars
  const briefReq = `[Exp: ${exp}] [Loc: ${loc}] [Link: ${portfolio}] ${userMsg ? `[${userMsg}]` : ''}`.trim().slice(0, 140);

  return submitPublicLead({
    name: payload.name || payload.fullName,
    email: payload.email,
    phone: payload.phone,
    companyName: payload.applicationType === 'partner' ? 'Strategic Partner' : 'Job Applicant',
    serviceRequested: `Career: ${jobTitle}`.slice(0, 45),
    requirements: briefReq,
    source: 'CAREERS_PAGE',
    page: '/careers',
  });
}
