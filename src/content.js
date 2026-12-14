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

// VIDEOS — files live in /public/videos, thumbnails in /public/videos/posters.
//   src:    an mp4 in /public/videos, e.g. "/videos/skincare-routine.mp4" (plays on the page)
//   url:    optional TikTok / Instagram link instead of src (card opens it in a new tab)
//   cover:  thumbnail image shown before the video plays
//   wide:   true for landscape (16:9) clips, false/absent for vertical (9:16)
//   brand:  leave '' unless it was a real brand collab
export const videos = [
  { title: 'Skincare routine', tag: 'Skincare', brand: '', src: '/videos/skincare-routine.mp4', cover: '/videos/posters/skincare-routine.jpg', wide: true },
  { title: 'Makeup routine', tag: 'Beauty', brand: '', src: '/videos/makeup-routine.mp4', cover: '/videos/posters/makeup-routine.jpg', wide: true },
  { title: 'Unboxing', tag: 'UGC review', brand: '', src: '/videos/unboxing.mp4', cover: '/videos/posters/unboxing.jpg' },
  { title: 'Beauty haul', tag: 'UGC review', brand: '', src: '/videos/beauty-haul.mp4', cover: '/videos/posters/beauty-haul.jpg', wide: true },
  { title: 'Haircare product demo', tag: 'Haircare', brand: '', src: '/videos/haircare-demo.mp4', cover: '/videos/posters/haircare-demo.jpg', wide: true },
  { title: 'Skincare favourites', tag: 'Skincare', brand: '', src: '/videos/skincare-favourites.mp4', cover: '/videos/posters/skincare-favourites.jpg', wide: true },
  { title: 'Small habits that can change your life', tag: 'Lifestyle', brand: '', src: '/videos/small-habits.mp4', cover: '/videos/posters/small-habits.jpg', wide: true },
]

// PHOTOS — files live in /public/images. size: '' | 'tall' | 'wide'
// An empty src shows a "Photo coming soon" tile.
export const photos = [
  { src: '/images/gallery/mirror-selfie.jpg', caption: 'Mirror selfie', size: 'tall' },
  { src: '/images/p1.jpg', caption: 'Beauty portrait', size: 'tall' },
  { src: '/images/gallery/pink-glow.jpg', caption: 'Self-care glow', size: 'tall' },
  { src: '/images/gallery/on-the-go.jpg', caption: 'On the go', size: 'tall' },
]

// PLACEHOLDER rates — set real prices when ready.
export const services = [
  { title: 'UGC videos', text: 'Testimonials, unboxings, tutorials, GRWM and hook-led ad creatives, delivered raw or edited.', rate: 'Rate on request' },
  { title: 'Video + photo bundle', text: 'A mix of short-form videos and matching product photos for a full campaign.', rate: 'Rate on request', featured: true },
  { title: 'Product photography', text: 'Aesthetic stills, in-hand shots and lifestyle images for your site, listings and socials.', rate: 'Rate on request' },
  { title: 'Posting & extras', text: 'Posting on my TikTok or Instagram, usage rights, whitelisting and rush delivery.', rate: 'Rate on request' },
]

// Brands Jinad has worked with or featured. Logos live in /public/images/brands
// (single-colour rose-gold PNGs). A brand with logo: '' shows its name instead.
export const brands = [
  { name: "Nala's Baby", logo: '/images/brands/nalas-baby.png' },
  { name: 'La Roche-Posay', logo: '/images/brands/la-roche-posay.png' },
  { name: 'Dr. Althea', logo: '' },
  { name: 'Dr. Melaxin', logo: '' },
  { name: 'CeraVe', logo: '/images/brands/cerave.png' },
  { name: 'Medicube', logo: '/images/brands/medicube.png' },
  { name: 'Anua', logo: '/images/brands/anua.png' },
  { name: 'Vaseline', logo: '/images/brands/vaseline.png' },
]

// PLACEHOLDERS — only add real quotes from real clients.
export const testimonials = [
  { quote: "A short quote from a brand you've worked with will sit here.", from: 'Brand name, product' },
  { quote: 'A second quote from a happy client goes here.', from: 'Brand name, campaign' },
  { quote: 'And a third, to round out the section.', from: 'Brand name, product' },
]

// Set to false once the placeholder sections above hold real content.
export const showPlaceholderNotes = true
