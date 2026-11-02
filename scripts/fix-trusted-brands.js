const fs = require('fs');

let content = fs.readFileSync('components/pages/trustedBrand.tsx', 'utf8');

// Replace misattributed names
content = content.replace('name: "Excellent Publicity",\nlogo: "/trustedLogos/siemens-energy.webp"', 'name: "Siemens Energy",\nlogo: "/trustedLogos/siemens-energy.webp"');
content = content.replace('name: "Excellent Publicity",\r\nlogo: "/trustedLogos/siemens-energy.webp"', 'name: "Siemens Energy",\r\nlogo: "/trustedLogos/siemens-energy.webp"');

content = content.replace('name: "UK Hair Transplant Clinics",\nlogo: "/trustedLogos/Headmasters.webp"', 'name: "Headmasters",\nlogo: "/trustedLogos/Headmasters.webp"');
content = content.replace('name: "UK Hair Transplant Clinics",\r\nlogo: "/trustedLogos/Headmasters.webp"', 'name: "Headmasters",\r\nlogo: "/trustedLogos/Headmasters.webp"');

content = content.replace('name: "UK Hair Transplant Clinics",\nlogo: "/trustedLogos/unify-healthcare-services.webp"', 'name: "Unify Healthcare Services",\nlogo: "/trustedLogos/unify-healthcare-services.webp"');
content = content.replace('name: "UK Hair Transplant Clinics",\r\nlogo: "/trustedLogos/unify-healthcare-services.webp"', 'name: "Unify Healthcare Services",\r\nlogo: "/trustedLogos/unify-healthcare-services.webp"');

content = content.replace('name: "UK Hair Transplant Clinics",\nlogo: "/trustedLogos/royez.webp"', 'name: "Royez",\nlogo: "/trustedLogos/royez.webp"');
content = content.replace('name: "UK Hair Transplant Clinics",\r\nlogo: "/trustedLogos/royez.webp"', 'name: "Royez",\r\nlogo: "/trustedLogos/royez.webp"');

fs.writeFileSync('components/pages/trustedBrand.tsx', content, 'utf8');
console.log('Fixed trusted brand names and alt tags.');

