// ─────────────────────────────────────────────────────────────
//  EDIT THIS FILE to update the site. No other code changes needed.
//  Images and videos go in /public (e.g. /public/images, /public/videos)
//  and are referenced from the site root, e.g. "/images/p1.jpg".
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Jinad',
  role: 'Content creator & UGC creator',
  tagline: 'Authentic, aesthetic content that connects with audiences.',
  email: 'hello.aishatjinad@gmail.com',
  tiktok: { handle: '@jinad_a', url: 'https://www.tiktok.com/@jinad_a', followers: '10K+' },
  instagram: { handle: '@call_me_jinad', url: 'https://www.instagram.com/call_me_jinad', followers: '7K' },
  combinedFollowers: '17K+',
  heroImage: '/images/p1.jpg',
  aboutImage: '/images/p2.jpg',
}

export const traits = ['Authentic', 'Aesthetic', 'Relatable', 'On-brief', 'Fast turnaround']

// icon: one of the keys in components/Icon.jsx
export const niches = [
  { title: 'Beauty', text: 'Makeup looks, GRWMs and first impressions.', icon: 'lipstick' },
  { title: 'Skincare', text: 'Routines, textures and before-and-after results.', icon: 'jar' },
  { title: 'Lifestyle', text: 'Day-in-my-life, favourites and everyday moments.', icon: 'heart' },
  { title: 'Haircare', text: 'Braids, wash days, styling and hair products.', icon: 'hair' },
  { title: 'Self-care', text: 'Resets, rituals and wellness that feel real.', icon: 'lotus' },
  { title: 'UGC reviews', text: 'Honest testimonials, unboxings and demos.', icon: 'clapper' },
]

// PLACEHOLDERS — swap in real videos.
//   url:   TikTok / Instagram / Drive link (card opens it in a new tab)
//   src:   an mp4 in /public/videos, e.g. "/videos/skincare.mp4" (plays on the page)
//   cover: a thumbnail image, e.g. "/images/skincare-cover.jpg"
export const videos = [
  { title: 'Skincare routine', tag: 'Skincare', brand: 'Brand name', url: '', src: '', cover: '' },
  { title: 'Makeup GRWM', tag: 'Beauty', brand: 'Brand name', url: '', src: '', cover: '' },
  { title: 'Wash day', tag: 'Haircare', brand: 'Brand name', url: '', src: '', cover: '' },
  { title: 'Product unboxing', tag: 'UGC review', brand: 'Brand name', url: '', src: '', cover: '' },
  { title: 'Sunday reset', tag: 'Self-care', brand: 'Brand name', url: '', src: '', cover: '' },
  { title: 'Day in my life', tag: 'Lifestyle', brand: 'Brand name', url: '', src: '', cover: '' },
]

// PLACEHOLDERS — empty src shows a "Photo coming soon" tile.
// size: '' | 'tall' | 'wide'
export const photos = [
  { src: '/images/p1.jpg', caption: 'Beauty portrait', size: 'tall' },
  { src: '', caption: 'Product flat lay', size: '' },
  { src: '', caption: 'In-hand shot', size: '' },
  { src: '/images/p2.jpg', caption: 'Lifestyle', size: 'tall' },
  { src: '', caption: 'Skincare close-up', size: 'wide' },
  { src: '', caption: 'Haircare', size: '' },
  { src: '', caption: 'Self-care moment', size: 'wide' },
  { src: '', caption: 'Unboxing', size: '' },
]

// PLACEHOLDER rates — set real prices when ready.
export const services = [
  { title: 'UGC videos', text: 'Testimonials, unboxings, tutorials, GRWM and hook-led ad creatives, delivered raw or edited.', rate: 'Rate on request' },
  { title: 'Video + photo bundle', text: 'A mix of short-form videos and matching product photos for a full campaign.', rate: 'Rate on request', featured: true },
  { title: 'Product photography', text: 'Aesthetic stills, in-hand shots and lifestyle images for your site, listings and socials.', rate: 'Rate on request' },
  { title: 'Posting & extras', text: 'Posting on my TikTok or Instagram, usage rights, whitelisting and rush delivery.', rate: 'Rate on request' },
]

// PLACEHOLDERS — add real brand names/logos (logo: "/images/brand.png").
export const brands = [
  { name: 'Brand logo', logo: '' },
  { name: 'Brand logo', logo: '' },
  { name: 'Brand logo', logo: '' },
  { name: 'Brand logo', logo: '' },
  { name: 'Brand logo', logo: '' },
]

// PLACEHOLDERS — only add real quotes from real clients.
export const testimonials = [
  { quote: "A short quote from a brand you've worked with will sit here.", from: 'Brand name, product' },
  { quote: 'A second quote from a happy client goes here.', from: 'Brand name, campaign' },
  { quote: 'And a third, to round out the section.', from: 'Brand name, product' },
]

// Set to false once the placeholder sections above hold real content.
export const showPlaceholderNotes = true
