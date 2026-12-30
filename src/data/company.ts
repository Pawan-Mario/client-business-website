export const company = {
  name: 'Mahakal Global Exim',
  legalName: 'Mahakal Global Exim',
  tagline: 'Connecting Freshness Across the Globe',
  description: 'An India-based fresh fruit export company focused on dependable sourcing, buyer-aligned packaging coordination, and professional international trade support.',
  email: 'mahakalglobalexim30@gmail.com',
  phone: '+91 9137808109',
  whatsapp: '919137808109',
  location: 'India',
  address: 'Sangharsh Nagar, Chandivali, Powai, Mumbai, Maharashtra 400072, India',
  siteUrl: import.meta.env.SITE || 'https://www.mahakalglobalexim.com',
  social: { linkedin: '', facebook: '', instagram: '' },
  mapLocation: {
    label: 'Sangharsh Nagar, Chandivali, Powai, Mumbai, Maharashtra 400072, India',
    embedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d6204.844557414458!2d72.89664638832731!3d19.106246078417517!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c7d8cbe05827%3A0x69b0b5f8dc346a13!2sSangharsh%20Nagar%2C%20Chandivali%2C%20Powai%2C%20Mumbai%2C%20Maharashtra%20400072!5e1!3m2!1sen!2sin!4v1797150244980!5m2!1sen!2sin',
    directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=Sangharsh+Nagar%2C+Chandivali%2C+Powai%2C+Mumbai%2C+Maharashtra+400072'
  },
  catalogStatus: 'draft' as const,
};

export const contactAvailable = Boolean(company.email || company.phone || company.whatsapp);
