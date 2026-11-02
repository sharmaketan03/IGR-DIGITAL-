import fs from 'fs';

let c = fs.readFileSync('components/about/WhoWeAreCustomView.tsx', 'utf8');

// Hero image
c = c.replace(
  `            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=2000&q=85&fm=webp"
            alt="IGR Digital Team Group"
            className="h-full w-full object-cover object-center filter brightness-[0.65] contrast-[1.1]"`,
  `            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1600&q=80&fm=webp"
            alt="IGR Digital Team Group"
            width={1600}
            height={600}
            loading="eager"
            className="h-full w-full object-cover object-center filter brightness-[0.65] contrast-[1.1]"`
);

// Video thumb
c = c.replace(
  `                  src={video.videoThumb}
                  alt={video.title}
                  className="h-full w-full object-cover opacity-75 group-hover:scale-105 transition-transform duration-500"`,
  `                  src={video.videoThumb}
                  alt={video.title}
                  width={600}
                  height={400}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover opacity-75 group-hover:scale-105 transition-transform duration-500"`
);

// Video author
c = c.replace(
  `                  src={video.authorImage}
                  alt={video.title}
                  className="h-16 w-16 rounded-full object-cover border-2 border-white shadow-sm mb-2"`,
  `                  src={video.authorImage}
                  alt={video.title}
                  width={64}
                  height={64}
                  loading="lazy"
                  decoding="async"
                  className="h-16 w-16 rounded-full object-cover border-2 border-white shadow-sm mb-2"`
);

// Workplace
c = c.replace(
  `                src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1200&q=85&fm=webp"
                alt="IGR Digital Workplace"
                className="h-full w-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"`,
  `                src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1200&q=80&fm=webp"
                alt="IGR Digital Workplace"
                width={1200}
                height={600}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"`
);

// Member image
c = c.replace(
  `                src={member.image}
                alt={member.name}
                className="h-full w-full object-cover"`,
  `                src={member.image}
                alt={member.name}
                width={160}
                height={160}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"`
);

// Awards image
c = c.replace(
  `                src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=800&q=80&fm=webp"
                alt="Vogue Awards"
                className="h-full w-full object-cover"`,
  `                src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=800&q=80&fm=webp"
                alt="Global Search Excellence Awards Trophy"
                width={400}
                height={300}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"`
);

// Also headings IDs
c = c.replace('Thousands of Reviews Build Trust and Confidence', 'Thousands of Reviews Build Trust and Confidence');
c = c.replace(
  '<h3 className="text-2xl sm:text-3xl font-extrabold text-[#111827] tracking-tight mb-8">',
  '<h3 id="thousands-of-reviews-build-trust-and-confidence" className="text-2xl sm:text-3xl font-extrabold text-[#111827] tracking-tight mb-8">'
);
c = c.replace(
  '<h2 className="text-3xl sm:text-4xl font-extrabold text-[#111827] tracking-tight">\n              IGR Digital Workplace Tour',
  '<h2 id="igr-digital-workplace-tour" className="text-3xl sm:text-4xl font-extrabold text-[#111827] tracking-tight">\n              IGR Digital Workplace Tour'
);
c = c.replace(
  '<h3 className="text-2xl sm:text-3xl font-extrabold text-[#111827] mt-1">\n                        Garvet Sharma [ Founder &amp; CEO ]',
  '<h3 id="garvet-sharma-founder-ceo" className="text-2xl sm:text-3xl font-extrabold text-[#111827] mt-1">\n                        Garvet Sharma [ Founder &amp; CEO ]'
);
c = c.replace(
  '<h2 className="text-3xl sm:text-4xl font-extrabold text-[#111827] tracking-tight">\n            Our Team',
  '<h2 id="our-team" className="text-3xl sm:text-4xl font-extrabold text-[#111827] tracking-tight">\n            Our Team'
);
c = c.replace(
  '<h4 className="mt-4 text-base font-extrabold text-[#111827]">\n                {member.name}',
  '<h4 id={slugify(member.name)} className="mt-4 text-base font-extrabold text-[#111827]">\n                {member.name}'
);
c = c.replace(
  '<h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">\n              The Sun Never Sets on IGR Digital',
  '<h3 id="the-sun-never-sets-on-igr-digital" className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">\n              The Sun Never Sets on IGR Digital'
);

fs.writeFileSync('components/about/WhoWeAreCustomView.tsx', c, 'utf8');
console.log('Finished updating all image dimensions, lazy loading, and heading IDs');

