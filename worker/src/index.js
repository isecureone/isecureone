const positions = new Set([
  'Senior IAM Architect',
  'IAM Security Architect',
  'PAM / CyberArk Architect',
  'Identity Governance Architect',
  'Enterprise Security Architect'
]);

const experienceOptions = new Set([
  '0–2 years',
  '3–5 years',
  '6–10 years',
  'More than 10 years'
]);

const maxResumeSize = 5 * 1024 * 1024;
const allowedResumeTypes = new Map([
  ['pdf', { mime: 'application/pdf', signature: [0x25, 0x50, 0x44, 0x46, 0x2d] }],
  ['doc', { mime: 'application/msword', signature: [0xd0, 0xcf, 0x11, 0xe0, 0xa1, 0xb1, 0x1a, 0xe1] }],
  ['docx', { mime: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', signature: [0x50, 0x4b, 0x03, 0x04] }]
]);

function jsonResponse(data, status, origin) {
  const headers = {
    'Content-Type': 'application/json; charset=UTF-8',
    'Cache-Control': 'no-store',
    'Vary': 'Origin'
  };
  if (origin) {
    headers['Access-Control-Allow-Origin'] = origin;
    headers['Access-Control-Allow-Methods'] = 'POST, OPTIONS';
    headers['Access-Control-Allow-Headers'] = 'Accept, Content-Type';
    headers['Access-Control-Max-Age'] = '86400';
  }
  return new Response(JSON.stringify(data), { status, headers });
}

function textField(form, name) {
  const value = form.get(name);
  return typeof value === 'string' ? value.trim() : '';
}

function hasSignature(bytes, signature) {
  return signature.every((byte, index) => bytes[index] === byte);
}

function toBase64(bytes) {
  let binary = '';
  const chunkSize = 0x8000;
  for (let offset = 0; offset < bytes.length; offset += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(offset, offset + chunkSize));
  }
  return btoa(binary);
}

function safeFilename(filename, extension) {
  const basename = filename.replace(/\\/g, '/').split('/').pop() || '';
  const sanitized = basename.replace(/[^A-Za-z0-9._-]/g, '_').slice(0, 120);
  return sanitized && !sanitized.startsWith('.') ? sanitized : `resume.${extension}`;
}

export default {
  async fetch(request, env) {
    const requestOrigin = request.headers.get('Origin') || '';
    const allowedOrigins = (env.ALLOWED_ORIGINS || '')
      .split(',')
      .map((origin) => origin.trim())
      .filter(Boolean);

    if (!requestOrigin || !allowedOrigins.includes(requestOrigin)) {
      return jsonResponse({ success: false, message: 'This origin is not allowed.' }, 403);
    }

    if (request.method === 'OPTIONS') {
      return new Response(null, {
        status: 204,
        headers: {
          'Access-Control-Allow-Origin': requestOrigin,
          'Access-Control-Allow-Methods': 'POST, OPTIONS',
          'Access-Control-Allow-Headers': 'Accept, Content-Type',
          'Access-Control-Max-Age': '86400',
          'Vary': 'Origin'
        }
      });
    }

    if (request.method !== 'POST') {
      return jsonResponse({ success: false, message: 'Method not allowed.' }, 405, requestOrigin);
    }

    if (new URL(request.url).pathname !== '/apply') {
      return jsonResponse({ success: false, message: 'Endpoint not found.' }, 404, requestOrigin);
    }

    if (!env.RESEND_API_KEY || !env.FROM_EMAIL) {
      return jsonResponse({ success: false, message: 'Application email is not configured.' }, 503, requestOrigin);
    }

    const contentLength = Number(request.headers.get('Content-Length') || 0);
    if (contentLength > maxResumeSize + 64 * 1024) {
      return jsonResponse({ success: false, message: 'The application is too large. Resume files must be up to 5 MB.' }, 413, requestOrigin);
    }

    let form;
    try {
      form = await request.formData();
    } catch {
      return jsonResponse({ success: false, message: 'The application form could not be read. Please try again.' }, 400, requestOrigin);
    }

    const name = textField(form, 'name').replace(/[\r\n]/g, ' ');
    const email = textField(form, 'email').replace(/[\r\n]/g, '');
    const phone = textField(form, 'phone').replace(/[\r\n]/g, ' ');
    const location = textField(form, 'location').replace(/[\r\n]/g, ' ');
    const position = textField(form, 'position');
    const experience = textField(form, 'experience');
    const linkedin = textField(form, 'linkedin');
    const coverLetter = textField(form, 'cover_letter');

    if (!name || name.length > 100
      || !email || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
      || !phone || phone.length > 30
      || !location || location.length > 100
      || !positions.has(position)
      || !experienceOptions.has(experience)
      || coverLetter.length > 5000
      || textField(form, 'consent') !== 'yes') {
      return jsonResponse({ success: false, message: 'Please check the required application details and consent.' }, 400, requestOrigin);
    }

    if (linkedin) {
      let linkedInUrl;
      try {
        linkedInUrl = new URL(linkedin);
      } catch {
        return jsonResponse({ success: false, message: 'Please enter a valid HTTPS LinkedIn profile URL.' }, 400, requestOrigin);
      }
      if (linkedInUrl.protocol !== 'https:' || !/(^|\.)linkedin\.com$/i.test(linkedInUrl.hostname)) {
        return jsonResponse({ success: false, message: 'Please enter a valid HTTPS LinkedIn profile URL.' }, 400, requestOrigin);
      }
    }

    const resume = form.get('resume');
    if (!(resume instanceof File) || !resume.size || resume.size > maxResumeSize) {
      return jsonResponse({ success: false, message: 'Please attach a PDF, DOC, or DOCX resume up to 5 MB.' }, 400, requestOrigin);
    }

    const extension = resume.name.split('.').pop().toLowerCase();
    const resumeType = allowedResumeTypes.get(extension);
    if (!resumeType) {
      return jsonResponse({ success: false, message: 'Please upload a PDF, DOC, or DOCX resume.' }, 400, requestOrigin);
    }

    const resumeBytes = new Uint8Array(await resume.arrayBuffer());
    if (!hasSignature(resumeBytes, resumeType.signature)) {
      return jsonResponse({ success: false, message: 'The resume file type could not be verified. Please upload a valid PDF, DOC, or DOCX file.' }, 400, requestOrigin);
    }

    const message = [
      'A new career application was submitted.',
      '',
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${phone}`,
      `Location: ${location}`,
      `Position: ${position}`,
      `Relevant experience: ${experience}`,
      `LinkedIn: ${linkedin || 'Not provided'}`,
      '',
      'Cover letter:',
      coverLetter || 'Not provided'
    ].join('\n');

    let emailResponse;
    try {
      emailResponse = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${env.RESEND_API_KEY}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          from: env.FROM_EMAIL,
          to: ['hr@isecureone.com'],
          reply_to: email,
          subject: `Career application - ${position}`,
          text: message,
          attachments: [{
            filename: safeFilename(resume.name, extension),
            content: toBase64(resumeBytes)
          }]
        })
      });
    } catch (error) {
      console.error('Resend request failed.', error instanceof Error ? error.message : 'Unknown error');
      return jsonResponse({ success: false, message: 'Your application could not be sent. Please try again later.' }, 502, requestOrigin);
    }

    if (!emailResponse.ok) {
      console.error('Resend rejected an application email.', emailResponse.status);
      return jsonResponse({ success: false, message: 'Your application could not be sent. Please try again later.' }, 502, requestOrigin);
    }

    return jsonResponse({ success: true, message: 'Your application has been sent to HR.' }, 200, requestOrigin);
  }
};
