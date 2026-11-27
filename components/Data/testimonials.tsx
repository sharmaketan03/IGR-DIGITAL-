export type Testimonial = {
  name: string;
  role: string;
  posterSrc: string;
  metric?: string;
  quote?: string;
};

export const testimonialsContent = {
  headline: "Clients Recommend Us",
  description:
    "Our digital marketing services have made a real difference for the brands we work with. Hear directly from our clients about how we've helped them grow their online business.",
  testimonials: [
    {
      name: "Rohan Khanna",
      role: "Founder, Zenith Healthcare Tech",
      metric: "+320% Organic Inquiries",
      quote: "IGR Digital scaled our organic patient inquiries by 320% across 6 key regions.",
      // Real founder interview setting in office with laptop & natural daylight
      posterSrc: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=800&q=80&fm=webp",
    },
    {
      name: "Priya Sharma",
      role: "Managing Director, Aura DTC Lifestyle",
      metric: "4.8x ROAS on Paid Media",
      quote: "The paid acquisition and CRO funnels delivered our highest profitable quarter to date.",
      // Real team strategy discussion in office room
      posterSrc: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80&fm=webp",
    },
    {
      name: "Vikram Malhotra",
      role: "Head of Marketing, Apex B2B SaaS",
      metric: "#1 Rankings for 80+ Keywords",
      quote: "Topical authority architecture pushed our demo requests past enterprise competitor targets.",
      // Real professional working in modern tech office workspace
      posterSrc: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80&fm=webp",
    },
    {
      name: "Ananya Deshmukh",
      role: "Co-Founder, Urban Living Ecommerce",
      metric: "+185% MoM Revenue Scale",
      quote: "Our Shopify store saw immediate velocity in organic conversion rates and basket sizes.",
      // Real collaborative business meeting in natural workplace
      posterSrc: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=800&q=80&fm=webp",
    },
  ] as Testimonial[],
};
