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
    } catch {}
    throw new Error(errMsg);
  }

  const json = await res.json();
  return json.data || json;
}

/**
 * Fetch active public job & partner openings controlled from Webliix CRM
 * @returns {Promise<Array>} Array of active job opening objects
 */
export async function fetchActiveJobOpenings() {
  const endpoint = resolveUrl('/api/v1/public/careers/openings');
  const res = await fetch(endpoint, {
    method: 'GET',
    headers: { 'Accept': 'application/json' },
  });
  if (!res.ok) {
    throw new Error(`Unable to fetch open roles (HTTP ${res.status})`);
  }
  const json = await res.json();
  const data = json.data ?? json;
  return Array.isArray(data) ? data : [];
}

/**
 * Submit a job or strategic partner career application
 * Routes directly to /api/v1/public/careers/apply (stored in CRM Jobs, never Leads)
 * @param {Object} payload Career application form data
 * @returns {Promise<Object>} API response object
 */
export async function submitCareerApplication(payload = {}) {
  const appType = payload.applicationType === 'partner' ? 'partner' : 'job';
  const requestBody = {
    jobOpeningId: payload.jobOpeningId || null,
    jobTitle: (payload.jobTitle || payload.position || (appType === 'partner' ? 'Strategic Growth Partner' : 'General Applicant')).trim().slice(0, 255),
    applicationType: appType,
    name: (payload.name || payload.fullName || '').trim().slice(0, 255),
    email: (payload.email || '').trim().toLowerCase().slice(0, 255),
    phone: (payload.phone || '').trim().slice(0, 100),
    location: (payload.location || 'Remote').trim().slice(0, 255),
    experience: (payload.experience || '').trim().slice(0, 100),
    portfolioUrl: (payload.portfolioUrl || '').trim().slice(0, 2048),
    resumeLink: (payload.resumeLink || '').trim().slice(0, 2048),
    message: (payload.message || '').trim().slice(0, 5000),
    payoutMethod: appType === 'partner' ? (payload.payoutMethod || '').trim().slice(0, 100) : undefined,
    payoutDetails: appType === 'partner' ? (payload.payoutDetails || '').trim().slice(0, 500) : undefined,
    clientLead: appType === 'partner' ? (payload.clientLead || '').trim().slice(0, 5000) : undefined,
    agreementAccepted: appType === 'partner' ? Boolean(payload.agreementAccepted) : false,
    honeypot: payload.honeypot || '',
    submissionTimestamp: payload.submissionTimestamp || undefined,
    humanCheckAnswer: payload.humanCheckAnswer !== undefined ? String(payload.humanCheckAnswer).trim() : undefined,
    humanCheckExpected: payload.humanCheckExpected !== undefined ? String(payload.humanCheckExpected).trim() : undefined,
  };

  const endpoint = resolveUrl('/api/v1/public/careers/apply');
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
    } catch {}
    throw new Error(errMsg);
  }

  const json = await res.json();
  return json.data || json;
}
