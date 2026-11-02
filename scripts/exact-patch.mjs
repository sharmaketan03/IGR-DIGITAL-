import fs from 'fs';

let c = fs.readFileSync('components/about/WhoWeAreCustomView.tsx', 'utf8');

// Replace video thumb
c = c.replace(
  `                    <img
                      src={video.videoThumb}
                      alt={video.title}
                      className="h-full w-full object-cover opacity-75 group-hover:scale-105 transition-transform duration-500"
                    />`,
  `                    <img
                      src={video.videoThumb}
                      alt={video.title}
                      width={600}
                      height={400}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover opacity-75 group-hover:scale-105 transition-transform duration-500"
                    />`
);

// Replace video author
c = c.replace(
  `                    <img
                      src={video.authorImage}
                      alt={video.title}
                      className="h-16 w-16 rounded-full object-cover border-2 border-white shadow-sm mb-2"
                    />`,
  `                    <img
                      src={video.authorImage}
                      alt={video.title}
                      width={64}
                      height={64}
                      loading="lazy"
                      decoding="async"
                      className="h-16 w-16 rounded-full object-cover border-2 border-white shadow-sm mb-2"
                    />`
);

// Replace workplace
c = c.replace(
  `              <img
                src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1200&q=85&fm=webp"
                alt="IGR Digital Workplace"
                className="h-full w-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"
              />`,
  `              <img
                src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1200&q=80&fm=webp"
                alt="IGR Digital Workplace"
                width={1200}
                height={600}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"
              />`
);

// Replace member image
c = c.replace(
  `                  <img
                    src={member.image}
                    alt={member.name}
                    className="h-full w-full object-cover"
                  />`,
  `                  <img
                    src={member.image}
                    alt={member.name}
                    width={160}
                    height={160}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />`
);

// Replace awards image
c = c.replace(
  `              <img
                src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=800&q=80&fm=webp"
                alt="Vogue Awards"
                className="h-full w-full object-cover"
              />`,
  `              <img
                src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=800&q=80&fm=webp"
                alt="Global Search Excellence Awards Trophy"
                width={400}
                height={300}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />`
);

// Headings IDs
c = c.replace(
  '<h2 className="text-3xl sm:text-4xl font-extrabold text-[#111827] tracking-tight">\n              IGR Digital Workplace Tour\n            </h2>',
  '<h2 id="igr-digital-workplace-tour" className="text-3xl sm:text-4xl font-extrabold text-[#111827] tracking-tight">\n              IGR Digital Workplace Tour\n            </h2>'
);

c = c.replace(
  '<h3 className="text-2xl sm:text-3xl font-extrabold text-[#111827] mt-1">\n                        Garvet Sharma [ Founder & CEO ]\n                      </h3>',
  '<h3 id="garvet-sharma-founder-ceo" className="text-2xl sm:text-3xl font-extrabold text-[#111827] mt-1">\n                        Garvet Sharma [ Founder & CEO ]\n                      </h3>'
);

c = c.replace(
  '<h2 className="text-3xl sm:text-4xl font-extrabold text-[#111827] tracking-tight">\n            Our Team\n          </h2>',
  '<h2 id="our-team" className="text-3xl sm:text-4xl font-extrabold text-[#111827] tracking-tight">\n            Our Team\n          </h2>'
);

c = c.replace(
  '<h4 className="mt-4 text-base font-extrabold text-[#111827]">\n                {member.name}\n              </h4>',
  '<h4 id={slugify(member.name)} className="mt-4 text-base font-extrabold text-[#111827]">\n                {member.name}\n              </h4>'
);

c = c.replace(
  '<h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">\n              The Sun Never Sets on IGR Digital\n            </h3>',
  '<h3 id="the-sun-never-sets-on-igr-digital" className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">\n              The Sun Never Sets on IGR Digital\n            </h3>'
);

fs.writeFileSync('components/about/WhoWeAreCustomView.tsx', c, 'utf8');
console.log('Successfully applied all exact replacements!');

