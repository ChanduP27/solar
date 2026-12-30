export const PROPERTY_TYPES = ['Home', 'Shop', 'Office', 'Factory', 'Other'] as const;
export type PropertyType = (typeof PROPERTY_TYPES)[number];

export const ENQUIRY_SOURCES = [
  'contact_form',
  'calculator',
  'service_modal',
  'callback_request',
] as const;
export type EnquirySource = (typeof ENQUIRY_SOURCES)[number];

export const ENQUIRY_STATUSES = [
  'new',
  'contacted',
  'site_visit_scheduled',
  'proposal_sent',
  'closed',
] as const;
export type EnquiryStatus = (typeof ENQUIRY_STATUSES)[number];

export const INSTALLATION_TYPES = [
  'Residential',
  'Commercial',
  'Industrial',
  'On-Grid',
] as const;
export type InstallationType = (typeof INSTALLATION_TYPES)[number];

// Exact blueprint constraints mirrored verbatim from firebase-blueprint.json & firestore.rules
export const ENQUIRY_LIMITS = {
  fullNameMin: 2,
  fullNameMax: 100,
  mobileMin: 10,
  mobileMax: 15,
  mobilePattern: /^[0-9+\-\s]{10,15}$/,
  cityMin: 2,
  cityMax: 120,
  monthlyBillMin: 1,
  monthlyBillMax: 40,
  requiredCapacityMax: 40,
  messageMax: 1000,
};

export const SETTINGS_LIMITS = {
  phoneMax: 20,
  whatsappMax: 20,
  emailMax: 120,
  officeAddressMax: 240,
  workingHoursMax: 120,
  gaMeasurementIdMax: 40,
  searchConsoleTokenMax: 120,
};

export const REVIEW_LIMITS = {
  customerNameMin: 2,
  customerNameMax: 80,
  areaMin: 2,
  areaMax: 80,
  reviewTextMin: 10,
  reviewTextMax: 600,
};

export interface EnquiryFormInput {
  fullName: string;
  mobileNumber: string;
  cityLocation: string;
  propertyType: PropertyType;
  monthlyBill: string;
  requiredCapacity: string;
  message: string;
  source: EnquirySource;
}

export interface ValidationErrors {
  fullName?: string;
  mobileNumber?: string;
  cityLocation?: string;
  monthlyBill?: string;
  requiredCapacity?: string;
  message?: string;
}

export function sanitizeEnquiry(input: EnquiryFormInput): EnquiryFormInput {
  return {
    fullName: input.fullName.trim().slice(0, ENQUIRY_LIMITS.fullNameMax),
    mobileNumber: input.mobileNumber.trim().slice(0, ENQUIRY_LIMITS.mobileMax),
    cityLocation: input.cityLocation.trim().slice(0, ENQUIRY_LIMITS.cityMax),
    propertyType: PROPERTY_TYPES.includes(input.propertyType) ? input.propertyType : 'Home',
    monthlyBill: input.monthlyBill.trim().slice(0, ENQUIRY_LIMITS.monthlyBillMax),
    requiredCapacity: input.requiredCapacity.trim().slice(0, ENQUIRY_LIMITS.requiredCapacityMax),
    message: input.message.trim().slice(0, ENQUIRY_LIMITS.messageMax),
    source: ENQUIRY_SOURCES.includes(input.source) ? input.source : 'contact_form',
  };
}

export function validateEnquiry(input: EnquiryFormInput): ValidationErrors {
  const errors: ValidationErrors = {};
  const name = input.fullName.trim();
  const mobile = input.mobileNumber.trim();
  const city = input.cityLocation.trim();
  const bill = input.monthlyBill.trim();

  if (name.length < ENQUIRY_LIMITS.fullNameMin) {
    errors.fullName = 'Please enter your full name.';
  } else if (name.length > ENQUIRY_LIMITS.fullNameMax) {
    errors.fullName = `Name must be under ${ENQUIRY_LIMITS.fullNameMax} characters.`;
  }

  const digitsOnly = mobile.replace(/\D/g, '');
  if (!ENQUIRY_LIMITS.mobilePattern.test(mobile) || digitsOnly.length < 10) {
    errors.mobileNumber = 'Please enter a valid 10-digit mobile number.';
  }

  if (city.length < ENQUIRY_LIMITS.cityMin) {
    errors.cityLocation = 'Please enter your city or locality in Indore.';
  }

  if (bill.length < ENQUIRY_LIMITS.monthlyBillMin) {
    errors.monthlyBill = 'Please share your approximate monthly electricity bill.';
  }

  if (input.requiredCapacity.trim().length > ENQUIRY_LIMITS.requiredCapacityMax) {
    errors.requiredCapacity = 'Capacity value is too long.';
  }

  if (input.message.trim().length > ENQUIRY_LIMITS.messageMax) {
    errors.message = `Message must be under ${ENQUIRY_LIMITS.messageMax} characters.`;
  }

  return errors;
}

export function buildWhatsAppUrl(whatsappNumber: string, text: string): string {
  const cleanDigits = whatsappNumber.replace(/\D/g, '');
  const encoded = encodeURIComponent(text);
  if (cleanDigits.length >= 10) {
    return `https://wa.me/${cleanDigits}?text=${encoded}`;
  }
  return `https://wa.me/?text=${encoded}`;
}
