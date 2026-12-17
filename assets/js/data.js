// Primp & Coddle — full service menu (from the official price list)
window.PC = {
  phone1: '0723065510',
  email: 'primpandcoddle@gmail.com',
  hours: 'Mon – Sat · 9:00 AM – 6:00 PM',
  hoursNote: 'Closed Sundays · Walk-ins welcome',
  phoneIntl: '+254723065510',
  whatsapp: '254723065510',
  // Floating Call / WhatsApp buttons use a separate line
  floatPhoneIntl: '+254712065510',
  floatWhatsapp: '254712065510',
  address: "Ground Floor, Aly's Centre, Westlands",
  addressLine2: 'Junction of Muthithi & Mpaka Road, Nairobi',
  tagline: 'Advanced Care. Radiant Results.',
  instagram: 'https://www.instagram.com/primpandcoddle/',
  facebook: 'https://www.facebook.com/PrimpandCoddle'
};

window.PC_MENU = [
  {
    id: 'nails', title: 'Nails', kicker: 'Hands & Feet',
    blurb: 'From a classic tidy-up to our luxury organic rituals, finished with a polish that lasts.',
    items: [
      { name: 'Normal Manicure', price: 1000, tags: ['Normal polish included'],
        desc: 'A classic manicure that neatens the nails and cuticles, exfoliates the skin and finishes with a moisture-rich massage.' },
      { name: 'Primp Manicure', price: 1600, tags: ['Gel polish included'], signature: true,
        desc: 'Our luxury manicure: the classic treatment plus a deeply exfoliating organic scrub of essential oils, herbs, minerals and leaf extracts to lift dead skin and lock in moisture, then a hand massage.' },
      { name: 'Normal Pedicure', price: 1200, tags: ['Normal polish included'],
        desc: 'A classic pedicure that neatens the nails and cuticles, exfoliates the skin and finishes with a moisture-rich massage.' },
      { name: 'Primp Pedicure', price: 2200, tags: ['Gel polish included'], signature: true,
        desc: 'A luxury pedicure with a bubble soak of natural plant oils. It relaxes stressed muscles, deeply exfoliates and moisturises dry, cracked skin, and ends with a relaxing foot massage.' },
      { name: 'Paraffin Wax: Manicure', price: 1500,
        desc: 'Removes dead skin, softens and heals calluses. Also helps with arthritis, sprains, pulled muscles and fibromyalgia by boosting blood flow and easing stiff joints.' },
      { name: 'Paraffin Wax: Pedicure', price: 2000,
        desc: 'The same soothing paraffin treatment for the feet. Softens, heals calluses and relaxes stiff joints.' }
    ]
  },
  {
    id: 'nail-extras', title: 'Additional Nail Services', kicker: 'Extensions & Art',
    blurb: 'Sculpted length, flawless overlays and art made to your design.',
    items: [
      { name: 'Acrylics', price: 3500 },
      { name: 'Acrylic / Gel Overlays', price: 2500 },
      { name: 'Acrylic / Gel Infills', price: 2000 },
      { name: 'Stick-ons / Tips', price: 1500 },
      { name: 'OPI Polish', price: 500 },
      { name: 'Gel Polish', price: 1000 },
      { name: 'Nail Art', price: [200, 500], tags: ['Depends on design'] },
      { name: 'Soak-off: Gel Polish', price: 100 },
      { name: 'Soak-off: Acrylics, Overlay, Gel Nails, Stick-ons', price: 500 }
    ]
  },
  {
    id: 'massage', title: 'Massage', kicker: 'Body & Mind',
    blurb: 'Hands-on therapies that release tension, improve circulation and restore your energy.',
    items: [
      { name: 'The Classic Primp Massage', price: 3500, time: '60 mins', signature: true,
        desc: 'Our signature massage: a gentle, uplifting full-body massage that boosts circulation, relieves muscle tension and stimulates the lymphatic system to process toxins faster.' },
      { name: 'Deep Tissue Massage', price: 4500, time: '60 mins',
        desc: 'A focused treatment for chronic muscle tension. Slower, more intense pressure targets the deeper layers of muscle tissue.' },
      { name: 'Aromatherapy Massage', price: 5000, time: '60 mins',
        desc: 'Our Classic Primp Massage with aromatherapeutic oils that calm, cleanse and re-energise. Great for easing anxiety and stress and flushing toxins from the lymphatic system.' },
      { name: 'Pre-Natal Massage', price: 3500, time: '60 mins',
        desc: 'A soothing massage for expectant mothers that relaxes tense muscles, eases sore spots and improves circulation and mobility. Tailored to your changing body.' },
      { name: 'Head, Neck & Shoulder / Back Massage', price: 1500, time: '20 mins',
        desc: 'An express massage for migraines, headaches, back pain, fatigue and anxiety. It also promotes hair growth.' }
    ]
  },
  {
    id: 'body', title: 'Body Scrubs & Hammam', kicker: 'Steam & Polish',
    blurb: 'Pair a scrub or steam with any massage for the ultimate luxury treatment.',
    items: [
      { name: 'Coffee Scrub', price: 2000, time: '20 mins',
        desc: 'A super-exfoliating body scrub that improves skin glow, texture and circulation, and helps reduce cellulite and tighten the skin.' },
      { name: 'Steam Only', price: 1000, time: '20 mins',
        desc: 'Steam opens your pores and makes you sweat, loosening dirt and debris while cleansing and detoxifying your skin.' },
      { name: 'Moroccan Bath', price: 3500, time: '45 mins', signature: true,
        desc: 'An ancient cleansing ritual from Morocco, similar to the Turkish bath. Steam, then a deep exfoliation with a special Moroccan scrub and a warm rinse, finished with argan oil and shea butter.' }
    ],
    note: 'Enhance your spa experience by pairing a scrub or steam with any of our massages.'
  },
  {
    id: 'waxing', title: 'Waxing', kicker: 'Smooth Skin',
    blurb: 'Precise, hygienic waxing for smooth, confident skin.',
    items: [
      { name: 'Legs', price: 1800 }, { name: 'Thighs', price: 1000 }, { name: 'Bikini', price: 1000 },
      { name: 'Brazilian', price: 2000 }, { name: 'Manzilian', price: 4000 }, { name: 'Underarm', price: 500 },
      { name: 'Arms', price: 1500 }, { name: 'Lip / Chin', price: 400 }, { name: 'Back', price: [2500, 4000] },
      { name: 'Chest', price: 2000 }, { name: 'Stomach', price: 1000 }
    ]
  },
  {
    id: 'vajacial', title: 'Vajacial', kicker: 'Intimate Care',
    blurb: 'A luxury intimate facial for fresh, smooth, confident skin.',
    items: [
      { name: 'Vajacial', price: 2000, signature: true,
        desc: 'A luxury treatment for the pubic area, bikini line and outer labia. It treats hyperpigmentation and ingrown hairs and removes dead skin cells, leaving you fresh and confident.' }
    ]
  },
  {
    id: 'facials', title: 'Facials', kicker: 'Skin Science',
    blurb: 'Advanced facials matched to your skin, from deep cleansing to non-surgical lifting.',
    items: [
      { name: 'Classic Facial', price: 4500,
        list: ['Deep cleanse', 'Exfoliants', 'Manual extractions', 'Hydrojelly mask', 'Moisture replenish'] },
      { name: 'Microneedling', price: 4500,
        list: ['Boosts collagen production', 'Reduces fine lines & wrinkles', 'Improves skin texture & tone', 'Fades acne scars & hyperpigmentation'],
        desc: 'For all skin types, fine lines, acne scars, enlarged pores and dull skin.' },
      { name: 'Nanoneedling', price: 6500,
        list: ['Enhances product absorption', 'Improves hydration & radiance', 'Reduces fine lines & pigmentation', 'Refines pores & smooths texture'],
        desc: 'For sensitive or dull skin, fine lines, enlarged pores and uneven tone.' },
      { name: 'Glow Fusion Facial', price: 7000,
        list: ['Deep hydration infusion', 'Deeply unclogs pores', 'Removes blackheads'],
        desc: 'For brightening dull-looking skin and hydrating it until it is soft and plump.' },
      { name: 'Radiant Lift Facial', price: 7000,
        list: ['Deeper product penetration', 'RF skin tightening & lifting', 'Collagen boost, softer fine lines', 'Non-surgical face lift'],
        desc: 'Anti-ageing and non-surgical face lift.' },
      { name: 'Hydra-Clear Facial', price: 8000,
        list: ['Deeper skin treatment', 'Kills acne-causing bacteria', 'Soothes inflammation'],
        desc: 'For acne-prone or textured skin, enlarged pores, whiteheads and blackheads.' },
      { name: 'Primp Deluxe Facial', price: 9500, signature: true,
        desc: 'All our advanced facial treatments in one: skin analysis, custom booster serum infusion, LED therapy and a relaxing foot massage. For every skin concern, as a luxe facial experience.' },
      { name: 'Add-on: Skin Analysis', price: 1000 },
      { name: 'Add-on: LED Therapy', price: 1000 }
    ]
  },
  {
    id: 'laser-hair', title: 'Laser Hair Removal', kicker: 'Safe · Effective · Lasting',
    blurb: 'Long-lasting smoothness for all skin tones.',
    items: [
      { name: 'Legs', price: 1800 }, { name: 'Thighs', price: 1000 }, { name: 'Bikini', price: 1000 },
      { name: 'Brazilian', price: 2000 }, { name: 'Underarm', price: 500 }, { name: 'Arms', price: 1500 },
      { name: 'Lip / Chin', price: 400 }, { name: 'Back', price: [2500, 4000] }, { name: 'Chest', price: 2000 },
      { name: 'Stomach', price: 1000 }
    ]
  },
  {
    id: 'laser-tattoo', title: 'Laser Tattoo Removal', kicker: 'Clear Skin',
    blurb: 'Advanced pico laser technology that safely breaks down tattoo ink for clearer skin.',
    items: [
      { name: 'Laser Tattoo Removal', price: null, tags: ['Price on consultation'],
        desc: 'Advanced pico laser technology that safely breaks down tattoo ink for clearer skin.' }
    ]
  },
  {
    id: 'cosmetic', title: 'Cosmetic Treatments', kicker: 'Semi-Permanent Artistry',
    blurb: 'Precision artistry for fuller brows and a natural-looking hairline.',
    items: [
      { name: 'Scalp Micropigmentation (SMP)', price: null, tags: ['Price on consultation'],
        desc: 'A non-surgical hair loss solution that uses pigment to replicate the look of natural hair follicles, mimicking a closely shaven scalp. It is also used to add density to thinning areas on the scalp, and for scar camouflage.' },
      { name: 'Ombré Brows (PMU)', price: null, tags: ['Price on consultation'],
        desc: 'Softly shaded, pigmented brows for a fuller and more polished look.' },
      { name: 'Touch-up: within 6 months', price: 5000, desc: 'A one-off colour boost, needed after 4 weeks.' },
      { name: 'Touch-up: within 1 year', price: 7000 },
      { name: 'Touch-up: after 1 year', price: 10000 },
      { name: 'Corrections / Brows from another artist', price: 10000 }
    ]
  },
  {
    id: 'lashes', title: 'Lashes', kicker: 'Frame Your Gaze',
    blurb: 'From subtle definition to bold, dramatic glamour.',
    items: [
      { name: 'Classic Set', price: 2000, desc: 'A simple, subtle set.' },
      { name: 'Hybrid Set', price: 3000, desc: 'A combination of classic and volume lashes for a wispy finish.' },
      { name: 'Volume Set', price: 3000, desc: 'For a glam, fluffy look.' },
      { name: 'Mega-Volume Set', price: 3500, signature: true, desc: 'Bold and dramatic, but still a glam look.' },
      { name: 'Lash Removal', price: 500 },
      { name: 'Infill: Classic Lashes', price: 1500 },
      { name: 'Infill: Hybrid Lashes', price: 2500 },
      { name: 'Infill: Volume Lashes', price: 2500 }
    ],
    note: 'Lash refill rates apply only to sets done within 3 weeks, with at least 50% of the lashes still intact.'
  }
];

window.fmtPrice = function (p) {
  if (p === null || p === undefined) return 'On consultation';
  const f = (n) => 'Ksh ' + n.toLocaleString('en-KE');
  return Array.isArray(p) ? f(p[0]) + ' – ' + p[1].toLocaleString('en-KE') : f(p);
};

/* Service photos per menu category (from the Primp & Coddle service photo guide).
   [file in assets/img/services/, label] */
window.PC_PHOTOS = {
  'facials': [
    ['01-facials-classic-facial', 'Classic Facial'], ['01-facials-microneedling', 'Microneedling'],
    ['01-facials-nanoneedling', 'Nanoneedling'], ['01-facials-hydra-clear-facial-hydrafacial', 'Hydra-Clear Facial'],
    ['01-facials-primp-deluxe-facial', 'Primp Deluxe Facial'], ['01-facials-glow-fusion-facial', 'Glow Fusion Facial'],
    ['01-facials-add-on-led-therapy', 'LED Therapy']
  ],
  'massage': [
    ['02-massage-the-classic-primp-massage', 'Classic Primp Massage'], ['02-massage-deep-tissue-massage', 'Deep Tissue'],
    ['02-massage-aromatherapy-massage', 'Aromatherapy'], ['02-massage-pre-natal-massage', 'Pre-Natal'],
    ['02-massage-head-neck-shoulder-back-massage', 'Head, Neck & Shoulder']
  ],
  'body': [
    ['03-body-scrubs-hammam-coffee-scrub', 'Coffee Scrub'], ['03-body-scrubs-hammam-steam-only', 'Steam'],
    ['03-body-scrubs-hammam-moroccan-bath', 'Moroccan Bath']
  ],
  'nails': [
    ['04-nails-normal-manicure', 'Normal Manicure'], ['04-nails-primp-manicure-gel', 'Primp Manicure'],
    ['04-nails-normal-pedicure', 'Normal Pedicure'], ['04-nails-primp-pedicure-gel', 'Primp Pedicure'],
    ['04-nails-paraffin-wax-manicure', 'Paraffin Manicure'], ['04-nails-paraffin-wax-pedicure', 'Paraffin Pedicure']
  ],
  'nail-extras': [
    ['05-additional-nail-services-acrylics', 'Acrylics'], ['05-additional-nail-services-acrylic-gel-overlays', 'Overlays'],
    ['05-additional-nail-services-acrylic-gel-infills', 'Infills'], ['05-additional-nail-services-stick-ons-tips', 'Tips'],
    ['05-additional-nail-services-nail-art', 'Nail Art']
  ],
  'waxing': [
    ['06-waxing-legs', 'Legs'], ['06-waxing-bikini', 'Bikini'], ['06-waxing-brazilian', 'Brazilian'],
    ['06-waxing-underarm', 'Underarm'], ['06-waxing-lip-chin', 'Lip / Chin'], ['06-waxing-stomach', 'Stomach'],
    ['06-waxing-back', 'Back']
  ],
  'vajacial': [['07-vajacial-vajacial', 'Vajacial']],
  'laser-hair': [
    ['08-laser-hair-removal-underarm', 'Underarm'], ['08-laser-hair-removal-legs', 'Legs'],
    ['08-laser-hair-removal-lip-chin', 'Lip / Chin'], ['08-laser-hair-removal-back', 'Back']
  ],
  'laser-tattoo': [['09-laser-tattoo-removal-laser-tattoo-removal-pico-laser', 'Pico Laser Tattoo Removal']],
  'cosmetic': [
    ['10-cosmetic-treatments-ombr-brows-pmu', 'Ombré Brows'],
    ['10-cosmetic-treatments-corrections-brows-from-another-artist', 'Brow Corrections'],
    ['10-cosmetic-treatments-scalp-micropigmentation-smp', 'Scalp Micropigmentation']
  ],
  'lashes': [
    ['11-lashes-classic-set', 'Classic Set'], ['11-lashes-hybrid-set', 'Hybrid Set'], ['11-lashes-volume-set', 'Volume Set'],
    ['11-lashes-mega-volume-wispy-set', 'Mega-Volume Set'], ['11-lashes-lash-removal', 'Lash Removal']
  ]
};
