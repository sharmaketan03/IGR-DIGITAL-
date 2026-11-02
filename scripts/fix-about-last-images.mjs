import fs from 'fs';

let c = fs.readFileSync('components/about/WhoWeAreCustomView.tsx', 'utf8');

c = c.replace(/<img\s+src="https:\/\/images\.unsplash\.com\/photo-1497215728101-856f4ea42174[^"]*"[^>]*>/, 
  '<img src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1200&q=80&fm=webp" alt="IGR Digital Workplace" width={1200} height={600} loading="lazy" decoding="async" className="h-full w-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700" />');

c = c.replace(/<img\s+src="https:\/\/images\.unsplash\.com\/photo-1556761175-5973dc0f32e7[^"]*"[^>]*>/,
  '<img src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=800&q=80&fm=webp" alt="Global Search Excellence Awards Trophy" width={400} height={300} loading="lazy" decoding="async" className="h-full w-full object-cover" />');

fs.writeFileSync('components/about/WhoWeAreCustomView.tsx', c, 'utf8');
console.log('Fixed workplace and awards images in WhoWeAreCustomView');

