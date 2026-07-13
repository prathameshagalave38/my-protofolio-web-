/**
 * Unified Contact Service
 * Separates presentation logic from API integration.
 * Currently runs in simulated demo mode but is pre-structured for
 * EmailJS, FastAPI, Node.js/Express, or SMTP services.
 */

// Toggle this to switch between different adapters
export const CONTACT_PROVIDER = 'demo'; // 'demo' | 'emailjs' | 'fastapi' | 'express'

export const PROVIDER_CONFIGS = {
  emailjs: {
    serviceId: 'service_placeholder',
    templateId: 'template_placeholder',
    publicKey: 'public_key_placeholder'
  },
  fastapi: {
    endpoint: 'https://api.prathamesh.dev/v1/contact' // future API endpoint
  },
  express: {
    endpoint: '/api/contact'
  }
};

/**
 * Submits the contact form to the configured provider.
 * @param {Object} data - Contact form fields
 * @param {string} data.name - Full name
 * @param {string} data.email - Email address
 * @param {string} data.subject - Subject line
 * @param {string} data.message - Message body
 * @param {string} [data.company] - Optional company name
 * @param {string} [data.projectType] - Optional project type selection
 * @returns {Promise<{success: boolean, message: string}>}
 */
export async function submitContactForm(data) {
  // Trim all string inputs
  const payload = {
    name: data.name?.trim(),
    email: data.email?.trim(),
    subject: data.subject?.trim(),
    message: data.message?.trim(),
    company: data.company?.trim() || '',
    projectType: data.projectType || 'General Inquiry',
    submittedAt: new Date().toISOString()
  };

  console.log('[ContactService] Initiating form submission with provider:', CONTACT_PROVIDER);
  console.log('[ContactService] Payload:', payload);

  switch (CONTACT_PROVIDER) {
    case 'emailjs':
      return submitToEmailJS(payload);
    case 'fastapi':
    case 'express':
      return submitToHttpEndpoint(payload, PROVIDER_CONFIGS[CONTACT_PROVIDER].endpoint);
    case 'demo':
    default:
      return submitSimulatedDemo(payload);
  }
}

/**
 * Demo Simulation Adapter
 */
async function submitSimulatedDemo(payload) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // Intentionally allow simulation of random error for testing error UI
      // To trigger a network error, name could contain "__trigger_network_error__"
      // To trigger validation error, name could contain "__trigger_validation_error__"
      if (payload.name?.includes('__trigger_network_error__')) {
        return reject({
          type: 'network',
          message: 'Network connection lost. Please check your internet connection and try again.'
        });
      }
      
      if (payload.name?.includes('__trigger_validation_error__')) {
        return reject({
          type: 'validation',
          message: 'The email address domain is blacklisted or invalid.'
        });
      }

      if (payload.name?.includes('__trigger_unexpected_error__')) {
        return reject({
          type: 'unexpected',
          message: 'An unexpected application server panic occurred (500).'
        });
      }

      resolve({
        success: true,
        message: 'Your message has been sent successfully! Prathamesh will get back to you shortly.'
      });
    }, 1800);
  });
}

/**
 * EmailJS Adapter Placeholder
 */
async function submitToEmailJS(payload) {
  const config = PROVIDER_CONFIGS.emailjs;
  if (config.serviceId === 'service_placeholder') {
    throw new Error('EmailJS integration is selected but credentials are not configured.');
  }

  // To integrate EmailJS, you would do:
  // import emailjs from '@emailjs/browser';
  // return emailjs.send(config.serviceId, config.templateId, payload, config.publicKey);
  
  return { success: true, message: 'Sent via EmailJS adapter' };
}

/**
 * HTTP REST API Adapter (FastAPI / Express)
 */
async function submitToHttpEndpoint(payload, endpoint) {
  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      const errBody = await response.json().catch(() => ({}));
      throw new Error(errBody.message || `HTTP error! status: ${response.status}`);
    }

    const result = await response.json();
    return {
      success: true,
      message: result.message || 'Your message has been delivered.'
    };
  } catch (error) {
    console.error('[ContactService] HTTP delivery failure:', error);
    throw {
      type: 'network',
      message: error.message || 'Failed to communicate with the contact server endpoint.'
    };
  }
}
