export type Testimonial = {
  name: string;
  role: string;
  videoSrc?: string;
  youtubeId?: string;
  posterSrc?: string;
  metric?: string;
};

export const testimonialsContent = {
  headline: "Clients Recommend Us",
  description:
    "Our digital marketing services have made a real difference for the brands we work with. Hear directly from our clients about how we've helped them grow their online business.",
  testimonials: [
    {
      name: "Rohan Khanna",
      role: "Founder, Zenith Healthcare Tech",
      metric: "+320% Organic Traffic & Inquiries",
      videoSrc: "https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1",
      posterSrc: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=800&q=80&fm=webp",
    },
    {
      name: "Priya Sharma",
      role: "Managing Director, Aura DTC Lifestyle",
      metric: "4.8x ROAS on Meta & Google Ads",
      videoSrc: "https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1",
      posterSrc: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80&fm=webp",
    },
    {
      name: "Vikram Malhotra",
      role: "Head of Marketing, Apex B2B SaaS",
      metric: "#1 Rankings across 80+ Commercial Queries",
      videoSrc: "https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1",
      posterSrc: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80&fm=webp",
    },
    {
      name: "Ananya Deshmukh",
      role: "Co-Founder, Urban Living Ecommerce",
      metric: "+185% Month-on-Month Revenue",
      videoSrc: "https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1",
      posterSrc: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=800&q=80&fm=webp",
    },
  ] as Testimonial[],
};
