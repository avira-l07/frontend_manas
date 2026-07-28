/**
 * Server-side Enquiry Validation Logic
 */
export const ALLOWED_SERVICES = [
  'Van Advertising',
  'Flex & Vinyl Printing',
  'In-Shop Branding',
  'Print Media',
  'Promotional Umbrellas and Canopies',
  'Promotional Kiosks and Stalls',
  'Billboard and Outdoor Advertising',
  'Corporate Gifting',
  'Other',
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[+]*[(]{0,1}[0-9]{1,4}[)]{0,1}[-\s./0-9]{7,15}$/;

export function validateEnquiryPayload(data) {
  const errors = {};

  if (!data || typeof data !== 'object') {
    return { isValid: false, errors: { _global: 'Invalid request payload' } };
  }

  const fullName = typeof data.fullName === 'string' ? data.fullName.trim() : '';
  const phone = typeof data.phone === 'string' ? data.phone.trim() : '';
  const email = typeof data.email === 'string' ? data.email.trim() : '';
  const companyName = typeof data.companyName === 'string' ? data.companyName.trim() : '';
  const serviceRequired = typeof data.serviceRequired === 'string' ? data.serviceRequired.trim() : '';
  const projectDetails = typeof data.projectDetails === 'string' ? data.projectDetails.trim() : '';

  // Full Name validation
  if (!fullName) {
    errors.fullName = 'Full Name is required';
  } else if (fullName.length < 2 || fullName.length > 80) {
    errors.fullName = 'Full Name must be between 2 and 80 characters';
  }

  // Phone validation
  if (!phone) {
    errors.phone = 'Phone Number is required';
  } else if (!PHONE_REGEX.test(phone)) {
    errors.phone = 'Please provide a valid phone number';
  }

  // Email validation
  if (!email) {
    errors.email = 'Email Address is required';
  } else if (!EMAIL_REGEX.test(email)) {
    errors.email = 'Please provide a valid email address';
  }

  // Company Name validation (Optional, length limit if provided)
  if (companyName && companyName.length > 100) {
    errors.companyName = 'Company name cannot exceed 100 characters';
  }

  // Service Required validation
  if (!serviceRequired) {
    errors.serviceRequired = 'Service Required is required';
  } else if (!ALLOWED_SERVICES.includes(serviceRequired)) {
    errors.serviceRequired = 'Selected service is invalid';
  }

  // Project Details validation
  if (!projectDetails) {
    errors.projectDetails = 'Project details are required';
  } else if (projectDetails.length < 10) {
    errors.projectDetails = 'Project details must be at least 10 characters';
  } else if (projectDetails.length > 2000) {
    errors.projectDetails = 'Project details cannot exceed 2000 characters';
  }

  const isValid = Object.keys(errors).length === 0;

  return {
    isValid,
    errors,
    sanitized: isValid
      ? {
          fullName,
          phone,
          email: email.toLowerCase(),
          companyName,
          serviceRequired,
          projectDetails,
        }
      : null,
  };
}
