// =========================================================================
// SANMUGAA TAILORING & BOUTIQUE — SITE DATA
// Edit this file to update shop details, products, prices, services & photos.
// =========================================================================

const SHOP = {
  name: 'SANMUGAA',
  fullName: 'SANMUGAA Tailoring & Boutique',
  cityEn: 'Jaffna, Sri Lanka',
  cityTa: 'யாழ்ப்பாணம், இலங்கை',
  // WhatsApp number with country code, digits only (e.g. '94771234567').
  // While empty, WhatsApp opens asking the visitor to pick your contact.
    whatsapp: '94767123071',
  phone: '+94 76 712 3071',
  hoursEn: '9:00 AM – 6:00 PM',
  hoursTa: 'காலை 9:00 – மாலை 6:00',
  addressEn: 'Jaffna, Sri Lanka',
  addressTa: 'யாழ்ப்பாணம், இலங்கை',
  // Google Maps "Embed a map" iframe src URL (optional)
  mapEmbed: 'https://www.google.com/maps?q=37.3898,-122.0814&output=embed',
  // Optional social links (leave empty to hide)
  instagram: '',
  facebook: ''
};

// Categories: [id, English name, Tamil name]
const CATS = [
  ['blouse', 'Blouse Designs', 'பிளவுஸ் வடிவமைப்புகள்'],
  ['frock', 'Frocks & Dresses', 'ஃபிராக் & ஆடைகள்'],
  ['party', 'Party Wear', 'பார்ட்டி உடைகள்'],
  ['trad', 'Traditional Wear', 'பாரம்பரிய உடைகள்'],
  ['bridal', 'Bridal & Occasion', 'மணப்பெண் & விசேட உடைகள்'],
  ['custom', 'Custom Designs', 'தனிப்பயன் வடிவமைப்புகள்']
];

// Colour swatch hex lookup for visual colour pickers
const COLOUR_HEX = {
  'Emerald Green': '#0d4a36',
  'Green': '#14523b',
  'Ivory Cream': '#f5ecd7',
  'Teal Floral': '#0d8f82',
  'Maroon': '#7a1c30',
  'Plum': '#4a1248',
  'Royal Gold': '#b58d3d',
  'Navy': '#223156',
  'Black': '#1e1c20',
  'Rose': '#b84a6e',
  'As shown': '#9b8ea4'
};

// Products list
// For real photos, order is [front, side, back]. Leave images: [] to show an
// elegant illustrated hanger silhouette marked "Photo coming soon".
const PRODUCTS = [
  {
    id: 'emerald-party-dress',
    cat: 'party',
    nameEn: 'Emerald Floral Party Dress',
    nameTa: 'மரகதப் பூ பார்ட்டி ஆடை',
    textEn: 'Deep emerald flared dress featuring delicate floral embroidery, sheer puff sleeves, smocked ruffled cuffs and a soft waist bow.',
    textTa: 'நுண்ணிய பூ எம்பிராய்டரி, மெல்லிய பஃப் கைகள், சுருக்க கைமுனை மற்றும் இடுப்பு முடிச்சுடன் கூடிய மரகதப் பச்சை விரிவு ஆடை.',
    price: 5500,
    colourHex: '#0d4a36',
    colours: ['Emerald Green', 'Maroon', 'Plum', 'Black'],
    fabricEn: 'Soft Chiffon & Crepe Lining (sample)',
    fabricTa: 'மென்மையான ஷிஃபான் & கிரேப் லைனிங் (மாதிரி)',
    stitchEn: 'Made to order · 7–10 days (sample)',
    stitchTa: 'ஆர்டர் செய்து தைக்கப்படும் · 7–10 நாட்கள் (மாதிரி)',
    tagEn: 'Featured',
    tagTa: 'சிறப்பு',
    featured: true,
    available: true,
    imgs: [
      'sanmugaa-dress-front.webp',
      'sanmugaa-dress-side.webp',
      'sanmugaa-dress-back.webp'
    ]
  },
  {
    id: 'ivory-pearl-blouse',
    cat: 'blouse',
    nameEn: 'Ivory Pearl-Button Puff Blouse',
    nameTa: 'வெண்மை முத்து பட்டன் பஃப் பிளவுஸ்',
    textEn: 'Textured ivory puff-sleeve top finished with dainty floral pearl buttons and a softly tailored waist silhouette.',
    textTa: 'அழகிய பூ வடிவ முத்து பட்டன்கள், மென்மையான பஃப் கைகள் மற்றும் நேர்த்தியான இடுப்பு அமைப்புடன் கூடிய ஐவரி டாப்/பிளவுஸ்.',
    price: 3500,
    colourHex: '#e6d7b9',
    colours: ['Ivory Cream', 'Rose', 'Black', 'Plum'],
    fabricEn: 'Crinkled Textured Cotton Blend (sample)',
    fabricTa: 'நுண்ணிய சுருக்க காட்டன் கலவை (மாதிரி)',
    stitchEn: 'Made to order · 5–7 days (sample)',
    stitchTa: 'ஆர்டர் செய்து தைக்கப்படும் · 5–7 நாட்கள் (மாதிரி)',
    tagEn: 'Bestseller',
    tagTa: 'விரும்பப்படுவது',
    featured: true,
    available: true,
    imgs: [
      'white-dress-front.webp',
      'white-dress-side.webp',
      'white-dress-back.webp'
    ]
  },
  {
    id: 'teal-floral-frock',
    cat: 'frock',
    nameEn: 'Teal Blossom Ruffle Frock',
    nameTa: 'நீலப்பச்சை மலர் ஃபிராக்',
    textEn: 'Vibrant teal and coral floral frock with flutter ruffle sleeves, a comfortable smocked waist and full pleated flare.',
    textTa: 'கொரல் மலர் அச்சு, அலையிடும் ரஃபிள் கைகள், வசதியான ஸ்மாக்ட் இடுப்பு மற்றும் முழு விரிவுடன் கூடிய அழகிய ஃபிராக்.',
    price: 4200,
    colourHex: '#0d8f82',
    colours: ['Teal Floral', 'Rose', 'Navy', 'As shown'],
    fabricEn: 'Breathable Printed Cotton (sample)',
    fabricTa: 'காற்றோட்டமான அச்சு காட்டன் (மாதிரி)',
    stitchEn: 'Made to order · Kids & Ladies sizes (sample)',
    stitchTa: 'ஆர்டர் செய்து தைக்கப்படும் · குழந்தைகள் & பெண்கள் (மாதிரி)',
    tagEn: 'New Arrival',
    tagTa: 'புதிய வரவு',
    featured: true,
    available: true,
    imgs: [
      'kidds-dress-front.webp',
      'kidds-dress-side.webp',
      'kidds-dress-back.webp'
    ]
  },
  {
    id: 'half-saree-set',
    cat: 'trad',
    nameEn: 'Traditional Half Saree Set',
    nameTa: 'பாரம்பரிய பாவாடை தாவணி',
    textEn: 'Timeless three-piece pavadai dhavani tailored for temple festivals, coming-of-age ceremonies and family functions.',
    textTa: 'கோவில் திருவிழாக்கள், விசேட நாட்கள் மற்றும் குடும்ப விழாக்களுக்கு ஏற்ற பாரம்பரிய பாவாடை தாவணி செட்.',
    price: 8500,
    colourHex: '#9a6a12',
    colours: ['Royal Gold', 'Maroon', 'Emerald Green', 'Plum'],
    fabricEn: 'Silk & Zari Border (sample)',
    fabricTa: 'பட்டு & ஜரிகை கரை (மாதிரி)',
    stitchEn: 'Custom measurement · 10–14 days (sample)',
    stitchTa: 'தனிப்பயன் அளவு · 10–14 நாட்கள் (மாதிரி)',
    tagEn: 'Made to Order',
    tagTa: 'ஆர்டர் தையல்',
    featured: false,
    available: true,
    imgs: []
  },
  {
    id: 'bridal-blouse',
    cat: 'bridal',
    nameEn: 'Bespoke Bridal Blouse',
    nameTa: 'மணப்பெண் கைவேலை பிளவுஸ்',
    textEn: 'Richly finished bridal blouse with custom neckline, sleeves and handwork designed to complement your wedding saree.',
    textTa: 'உங்கள் திருமண சேலைக்குப் பொருத்தமான கழுத்து, கை வடிவம் மற்றும் நுண்ணிய கைவேலைப்பாட்டுடன் தைக்கப்படும் மணப்பெண் பிளவுஸ்.',
    price: 12500,
    colourHex: '#8e1b2d',
    colours: ['Maroon', 'Royal Gold', 'Plum', 'Emerald Green'],
    fabricEn: 'Bridal Silk / Raw Silk (sample)',
    fabricTa: 'பிரைடல் சில்க் / ரா சில்க் (மாதிரி)',
    stitchEn: 'Personal fitting included (sample)',
    stitchTa: 'நேரடி அளவெடுப்புடன் (மாதிரி)',
    tagEn: 'Bridal',
    tagTa: 'மணப்பெண்',
    featured: false,
    available: true,
    imgs: [kurti-front.webp'
          kurti-side.webp'
          kurti-back.webp]
  },
  {
    id: 'Kurti set',
    cat: 'Kauti',
    nameEn: 'Your Own Custom Design',
    nameTa: 'உங்கள் சொந்த வடிவமைப்பு',
    textEn: 'Have an inspiration photo or sketch? Share it on WhatsApp and we will craft it precisely to your measurements.',
    textTa: 'உங்களிடம் ஒரு மாதிரிப் படம் உள்ளதா? வாட்ஸ்அப்பில் பகிருங்கள்; உங்கள் அளவுக்கு ஏற்றவாறு நேர்த்தியாகத் தைத்துத் தருவோம்.',
    price: 4000,
    colourHex: '#4a1248',
    colours: ['As shown', 'Plum', 'Maroon', 'Emerald Green', 'Black'],
    fabricEn: 'Your fabric or boutique selection',
    fabricTa: 'உங்கள் துணி அல்லது கடைத் தேர்வு',
    stitchEn: 'Quoted after design review (sample)',
    stitchTa: 'வடிவமைப்பைப் பார்த்தபின் விலை (மாதிரி)',
    tagEn: 'Bespoke',
    tagTa: 'தனிப்பயன்',
    featured: false,
    available: true,
    imgs: []
  }
];

// Tailoring services: [icon, English, Tamil, short description EN, short description TA]
const SERVICES = [
  ['✦', 'Blouse Stitching', 'பிளவுஸ் தையல்', 'Precision-fit everyday, lining and designer blouses.', 'துல்லியமான அளவுடன் அன்றாட மற்றும் டிசைனர் பிளவுஸ்கள்.'],
  ['❀', 'Saree Blouse Designs', 'சேலை பிளவுஸ் வடிவங்கள்', 'Trendy back necks, puff sleeves and tassel finishes.', 'நவீன பின் கழுத்து, பஃப் கை மற்றும் குஞ்ச வேலைகள்.'],
  ['◈', 'Ladies Dresses', 'பெண்கள் ஆடைகள்', 'Tailored maxis, midis, A-line dresses and office wear.', 'மேக்ஸி, மிடி மற்றும் நேர்த்தியான பெண்கள் ஆடைகள்.'],
  ['✧', 'Party Wear', 'பார்ட்டி உடைகள்', 'Statement evening gowns and embroidered occasion wear.', 'விசேட மாலை மற்றும் பார்ட்டி ஆடைகள்.'],
  ['♛', 'Bridal Wear', 'மணப்பெண் உடை', 'Custom bridal blouses, reception outfits and fittings.', 'மணப்பெண் பிளவுஸ் மற்றும் திருமண ஆடை தையல்.'],
  ['❋', 'Casual & Kids Wear', 'அன்றாட & குழந்தைகள் உடை', 'Comfortable cotton frocks, tops and matching sets.', 'வசதியான காட்டன் ஃபிராக் மற்றும் டாப்ஸ்.'],
  ['❖', 'Kurti Designs', 'குர்தி வடிவமைப்புகள்', 'Churidhar sets, straight kurtis and festive tunics.', 'சுடிதார், குர்தி மற்றும் பண்டிகை ஆடைகள்.'],
  ['✂', 'Custom Dress Designs', 'தனிப்பயன் ஆடைகள்', 'Bring your photo or idea — stitched from scratch.', 'உங்கள் படம் அல்லது யோசனைப்படி முழுமையான தையல்.']
];

// Custom lookbook gallery items. Add your own photos here:
// { src: 'images/my-photo.jpg', cat: 'blouse', titleEn: '...', titleTa: '...' }
// When empty, the gallery showcases all 9 real dress angle photos automatically.
const GALLERY = [];

// Frequently Asked Questions (shown on About & Contact pages)
const FAQS = [
  {
    qEn: 'How long does custom stitching take?',
    qTa: 'தனிப்பயன் தையலுக்கு எத்தனை நாட்கள் ஆகும்?',
    aEn: 'Standard blouses and dresses usually take 5–10 days. Bridal and heavy handwork orders take 2–3 weeks. Exact timing is confirmed on WhatsApp when you book.',
    aTa: 'சாதாரண பிளவுஸ் மற்றும் ஆடைகளுக்கு 5–10 நாட்கள் ஆகும். மணப்பெண் மற்றும் கைவேலை ஆடைகளுக்கு 2–3 வாரங்கள் ஆகும். முன்பதிவின் போது துல்லியமான நாள் உறுதி செய்யப்படும்.'
  },
  {
    qEn: 'Can I bring my own fabric?',
    qTa: 'என்னுடைய சொந்தத் துணியைக் கொண்டு வரலாமா?',
    aEn: 'Yes! You are welcome to bring your saree, blouse piece or dress material directly to the boutique, along with any reference photo.',
    aTa: 'ஆம்! உங்கள் சேலை, பிளவுஸ் துணி அல்லது ஆடைத் துணியை மாதிரிப் படத்துடன் நேரடியாகக் கடைக்குக் கொண்டு வரலாம்.'
  },
  {
    qEn: 'How do I share my measurements?',
    qTa: 'என் அளவுகளை எவ்வாறு அனுப்புவது?',
    aEn: 'You can book an in-shop measurement appointment in Jaffna, drop off a well-fitting sample garment, or enter your inches on the product page when choosing "Custom Fit".',
    aTa: 'யாழ்ப்பாணக் கடையில் நேரடி அளவெடுப்புக்கு முன்பதிவு செய்யலாம், பொருத்தமான மாதிரி ஆடையைக் கொடுக்கலாம், அல்லது "உங்கள் அளவுக்கு" என்பதைத் தேர்வு செய்து அளவுகளை உள்ளிடலாம்.'
  },
  {
    qEn: 'Does sending a WhatsApp message confirm my order?',
    qTa: 'வாட்ஸ்அப் செய்தி அனுப்பினால் ஆர்டர் உறுதியாகிவிடுமா?',
    aEn: 'No — WhatsApp starts the conversation so we can confirm fabric availability, exact price, measurements and delivery date. Prices shown are sample placeholders.',
    aTa: 'இல்லை — துணி, சரியான விலை, அளவுகள் மற்றும் தரும் நாளைப் பேசி உறுதிசெய்யவே வாட்ஸ்அப் செய்தி உதவுகிறது. காட்டப்பட்டுள்ள விலைகள் மாதிரிகள் மட்டுமே.'
  },
  {
    qEn: 'Do you do alterations after fitting?',
    qTa: 'தையலுக்குப் பின் அளவு மாற்றம் (alteration) செய்வீர்களா?',
    aEn: 'Yes, fitting checks and minor adjustments are part of our tailoring care so your outfit feels comfortable and confident.',
    aTa: 'ஆம், ஆடை உங்களுக்கு மிகவும் பொருத்தமாக இருக்கச் சிறிய அளவு மாற்றங்களும் எங்கள் சேவையில் அடங்கும்.'
  }
];

// Size guide reference (in inches)
const SIZE_GUIDE = [
  ['XS', '32', '26', '35', '13.5'],
  ['S', '34', '28', '37', '14.0'],
  ['M', '36', '30', '39', '14.5'],
  ['L', '38', '32', '41', '15.0'],
  ['XL', '40', '34', '43', '15.5'],
  ['XXL', '42', '36', '45', '16.0']
];
