import fs from 'fs';

let c = fs.readFileSync('components/about/WhoWeAreCustomView.tsx', 'utf8');

// 1. Add slugify import
if (!c.includes('slugifyHeading')) {
  c = c.replace(
    'import React, { useState } from "react";',
    'import React, { useState } from "react";\nimport { slugifyHeading as slugify } from "@/lib/slugify";'
  );
}

// 2. Team member images to .webp and Unsplash to &fm=webp
c = c.replace('/team/Ceo-Founder.png', '/team/Ceo-Founder.webp');
c = c.replace('/team/Sr. Marketing  Expert.png', '/team/Sr. Marketing  Expert.webp');
c = c.replace('/team/Social-Media-Manager.png', '/team/Social-Media-Manager.webp');
c = c.replace('/team/video-editor.png', '/team/video-editor.webp');
c = c.replace('/team/ReactNative.png', '/team/ReactNative.webp');

// Append &fm=webp to all unsplash URLs
c = c.replace(/https:\/\/images\.unsplash\.com\/[^"'\s`]+/g, (match) => {
  if (match.includes('fm=webp')) return match;
  return match.includes('?') ? `${match}&fm=webp` : `${match}?auto=format&fit=crop&fm=webp`;
});

// 3. Section IDs and Headings
// Hero H1
c = c.replace(
  '<h1 className="max-w-4xl text-3xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl text-white drop-shadow-md">',
  '<h1 id="about-hero" className="max-w-4xl text-3xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl text-white drop-shadow-md">'
);

// About Us H2
c = c.replace(
  '<h2 className="text-3xl sm:text-4xl font-extrabold text-[#111827] tracking-tight">\n                  About Us\n                </h2>',
  '<h2 id="about-us" className="text-3xl sm:text-4xl font-extrabold text-[#111827] tracking-tight">\n                  About Us\n                </h2>'
);

// Vision / Mission / Values
c = c.replace(
  '<h3 className="text-xl font-extrabold text-[#111827]">Vision</h3>',
  '<h3 id="vision" className="text-xl font-extrabold text-[#111827]">Vision</h3>'
);
c = c.replace(
  '<h3 className="text-xl font-extrabold text-[#111827]">Mission</h3>',
  '<h3 id="mission" className="text-xl font-extrabold text-[#111827]">Mission</h3>'
);
c = c.replace(
  '<h3 className="text-xl font-extrabold text-[#111827]">Values</h3>',
  '<h3 id="values" className="text-xl font-extrabold text-[#111827]">Values</h3>'
);

// Happy clients
c = c.replace(
  '<h2 className="text-3xl sm:text-4xl font-extrabold text-[#111827] tracking-tight">\n              Glimpse of Our Happy Clients!\n            </h2>',
  '<h2 id="happy-clients" className="text-3xl sm:text-4xl font-extrabold text-[#111827] tracking-tight">\n              Glimpse of Our Happy Clients!\n            </h2>'
);

// Reviews
c = c.replace(
  '<h3 className="text-2xl sm:text-3xl font-extrabold text-[#111827] tracking-tight mb-8">\n              Thousands of Reviews Build Trust and Confidence\n            </h3>',
  '<h3 id="client-reviews" className="text-2xl sm:text-3xl font-extrabold text-[#111827] tracking-tight mb-8">\n              Thousands of Reviews Build Trust and Confidence\n            </h3>'
);

// Workplace Tour
c = c.replace(
  '<h2 className="text-3xl sm:text-4xl font-extrabold text-[#111827] tracking-tight">\n              IGR Digital Workplace Tour\n            </h2>',
  '<h2 id="workplace-tour" className="text-3xl sm:text-4xl font-extrabold text-[#111827] tracking-tight">\n              IGR Digital Workplace Tour\n            </h2>'
);

// Leadership H3
c = c.replace(
  '<h3 className="text-2xl sm:text-3xl font-extrabold text-[#111827] mt-1">\n                        Garvet Sharma [ Founder &amp; CEO ]\n                      </h3>',
  '<h3 id="leadership" className="text-2xl sm:text-3xl font-extrabold text-[#111827] mt-1">\n                        Garvet Sharma [ Founder &amp; CEO ]\n                      </h3>'
);
// Also in case & was written as &
c = c.replace(
  '<h3 className="text-2xl sm:text-3xl font-extrabold text-[#111827] mt-1">\n                        Garvet Sharma [ Founder & CEO ]\n                      </h3>',
  '<h3 id="leadership" className="text-2xl sm:text-3xl font-extrabold text-[#111827] mt-1">\n                        Garvet Sharma [ Founder & CEO ]\n                      </h3>'
);

// Our Team H2
c = c.replace(
  '<h2 className="text-3xl sm:text-4xl font-extrabold text-[#111827] tracking-tight">\n            Our Team\n          </h2>',
  '<h2 id="our-team" className="text-3xl sm:text-4xl font-extrabold text-[#111827] tracking-tight">\n            Our Team\n          </h2>'
);

// Team member H4
c = c.replace(
  '<h4 className="mt-4 text-base font-extrabold text-[#111827]">\n                {member.name}\n              </h4>',
  '<h4 id={slugify(member.name)} className="mt-4 text-base font-extrabold text-[#111827]">\n                {member.name}\n              </h4>'
);

// Industry recognition H2
c = c.replace(
  '<h2 className="text-3xl sm:text-4xl font-extrabold text-[#111827] tracking-tight mb-12">\n            Industry Recognition\n          </h2>',
  '<h2 id="industry-recognition" className="text-3xl sm:text-4xl font-extrabold text-[#111827] tracking-tight mb-12">\n            Industry Recognition\n          </h2>'
);

// Awards H4
c = c.replace(
  '<h4 className="font-bold text-base text-[#111827]">Global Search Excellence Awards</h4>',
  '<h4 id="global-search-excellence-awards" className="font-bold text-base text-[#111827]">Global Search Excellence Awards</h4>'
);
c = c.replace(
  '<h4 className="font-bold text-base text-white">Forbes Agency Council</h4>',
  '<h4 id="forbes-agency-council" className="font-bold text-base text-white">Forbes Agency Council</h4>'
);

// Closing strip H3
c = c.replace(
  '<h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">\n              The Sun Never Sets on IGR Digital\n            </h3>',
  '<h3 id="global-reach" className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">\n              The Sun Never Sets on IGR Digital\n            </h3>'
);

// 4. Update Images with width/height and loading="lazy" (Hero image is eager, others lazy)
// Hero team image:
c = c.replace(
  '<img\n            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=2000&q=85"\n            alt="IGR Digital Team Group"\n            className="h-full w-full object-cover object-center filter brightness-[0.65] contrast-[1.1]"\n          />',
  '<img\n            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1600&q=80&fm=webp"\n            alt="IGR Digital Team Group"\n            width={1600}\n            height={600}\n            loading="eager"\n            className="h-full w-full object-cover object-center filter brightness-[0.65] contrast-[1.1]"\n          />'
);

// Video thumb image:
c = c.replace(
  '<img\n                  src={video.videoThumb}\n                  alt={video.title}\n                  className="h-full w-full object-cover opacity-75 group-hover:scale-105 transition-transform duration-500"\n                />',
  '<img\n                  src={video.videoThumb}\n                  alt={video.title}\n                  width={600}\n                  height={400}\n                  loading="lazy"\n                  decoding="async"\n                  className="h-full w-full object-cover opacity-75 group-hover:scale-105 transition-transform duration-500"\n                />'
);

// Video author image:
c = c.replace(
  '<img\n                  src={video.authorImage}\n                  alt={video.title}\n                  className="h-16 w-16 rounded-full object-cover border-2 border-white shadow-sm mb-2"\n                />',
  '<img\n                  src={video.authorImage}\n                  alt={video.title}\n                  width={64}\n                  height={64}\n                  loading="lazy"\n                  decoding="async"\n                  className="h-16 w-16 rounded-full object-cover border-2 border-white shadow-sm mb-2"\n                />'
);

// Workplace image:
c = c.replace(
  '<img\n                src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1200&q=85"\n                alt="IGR Digital Workplace"\n                className="h-full w-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"\n              />',
  '<img\n                src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1200&q=80&fm=webp"\n                alt="IGR Digital Workplace"\n                width={1200}\n                height={600}\n                loading="lazy"\n                decoding="async"\n                className="h-full w-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"\n              />'
);

// CEO image:
c = c.replace(
  '<img\n                    src="/team/Ceo-Founder.png"\n                    alt="Garvet Sharma - Founder & CEO"\n                    className="h-full w-full object-cover"\n                  />',
  '<img\n                    src="/team/Ceo-Founder.webp"\n                    alt="Garvet Sharma - Founder & CEO"\n                    width={400}\n                    height={500}\n                    loading="lazy"\n                    decoding="async"\n                    className="h-full w-full object-cover"\n                  />'
);
c = c.replace(
  '<img\n                    src="/team/Ceo-Founder.webp"\n                    alt="Garvet Sharma - Founder & CEO"\n                    className="h-full w-full object-cover"\n                  />',
  '<img\n                    src="/team/Ceo-Founder.webp"\n                    alt="Garvet Sharma - Founder & CEO"\n                    width={400}\n                    height={500}\n                    loading="lazy"\n                    decoding="async"\n                    className="h-full w-full object-cover"\n                  />'
);

// Team members grid image:
c = c.replace(
  '<img\n                src={member.image}\n                alt={member.name}\n                className="h-full w-full object-cover"\n              />',
  '<img\n                src={member.image}\n                alt={member.name}\n                width={160}\n                height={160}\n                loading="lazy"\n                decoding="async"\n                className="h-full w-full object-cover"\n              />'
);

// Recognition award image:
c = c.replace(
  '<img\n                src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=800&q=80"\n                alt="Vogue Awards"\n                className="h-full w-full object-cover"\n              />',
  '<img\n                src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=800&q=80&fm=webp"\n                alt="Global Search Excellence Awards Trophy"\n                width={400}\n                height={300}\n                loading="lazy"\n                decoding="async"\n                className="h-full w-full object-cover"\n              />'
);

// 5. Fix generic link text "Read More"
c = c.replace(
  '<span>Read More</span>\n                    <ArrowRight className="h-4 w-4" />',
  '<span>Contact Our Team</span>\n                    <span className="sr-only"> to discuss custom digital marketing solutions</span>\n                    <ArrowRight className="h-4 w-4" />'
);

fs.writeFileSync('components/about/WhoWeAreCustomView.tsx', c, 'utf8');
console.log('Successfully updated WhoWeAreCustomView.tsx with headings, images, webp, and accessible links.');

