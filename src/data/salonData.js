// Central data registry for Meryam Asghar Hair Artistry

export const businessInfo = {
  name: 'Meryam Asghar Hair Artistry',
  tagline: "Pakistan's Premier Hair Coloring Trendsetter",
  rating: 4.5,
  reviewCount: 704,
  phonePrimary: '+92 333 2285541',
  phoneSecondary: '+92 331 2211252',
  email: 'Marieasghar@gmail.com',
  address:
    "Khalid Corner, Pedro D'Souza Rd, opposite Ghafooria Masjid, Garden East, Karachi, 74500, Pakistan",
}

export const hours = [
  { day: 'Friday', time: '11:30 am – 7:30 pm', closed: false },
  { day: 'Saturday', time: '11:30 am – 7:30 pm', closed: false },
  { day: 'Sunday', time: '11:30 am – 7:30 pm', closed: false },
  { day: 'Monday', time: 'Closed', closed: true },
  { day: 'Tuesday', time: '11:30 am – 7:30 pm', closed: false },
  { day: 'Wednesday', time: '11:30 am – 7:30 pm', closed: false },
  { day: 'Thursday', time: '11:30 am – 7:30 pm', closed: false },
]

export const aboutNarrative =
  'Over the years, our salon has redefined hair coloring standards in Pakistan, setting a benchmark for creativity and quality. By introducing innovative techniques and using high-quality, eco-friendly products, we have transformed the local hair industry landscape. Our team of experienced colorists is trained in the latest global trends, ensuring that each client receives a personalized and cutting-edge hair coloring experience. We prioritize the health and integrity of hair, offering a range of services from subtle highlights to bold, vibrant transformations.'

export const appointmentSteps = [
  {
    id: '01',
    title: 'Arrive within your window',
    time: '12:30 PM – 1:30 PM',
    description:
      'Clients arrive at the studio any time within this window on their appointment day. There are no individually assigned time slots inside the window — arriving earlier simply places you earlier in the queue.',
  },
  {
    id: '02',
    title: 'Strand test',
    time: '45 minutes · Rs. 500',
    description:
      'Every color service begins with a strand test, performed for the absolute safety and health of your hair. This lets us confirm how your hair will respond before any color touches your full head.',
  },
  {
    id: '03',
    title: 'First-come, first-served queue',
    time: 'Throughout your window',
    description:
      'All clients are served strictly in the order they arrive within the 12:30–1:30 PM window. Arriving closer to 12:30 PM means an earlier place in line.',
  },
  {
    id: '04',
    title: 'Consultation with Meryam',
    time: 'From 1:30 PM',
    description:
      'Meryam arrives at 1:30 PM to personally check every strand test, walk you through a custom color consultation, and begin the artistry process soon after.',
  },
]

export const services = [
  {
    id: 'champagne-blonde',
    name: 'Champagne Blonde Balayage',
    duration: '4–5 hrs',
    priceFrom: 'Rs. 15,000',
    description: 'Our signature hand-painted balayage in warm champagne tones.',
  },
  {
    id: 'full-color',
    name: 'Full Color Transformation',
    duration: '5–6 hrs',
    priceFrom: 'Rs. 18,000',
    description: 'Bold, vibrant full-head color for a complete change.',
  },
  {
    id: 'root-touch-up',
    name: 'Root Touch-Up & Gloss',
    duration: '2–3 hrs',
    priceFrom: 'Rs. 8,000',
    description: 'Refresh your roots and add a glossy, dimensional finish.',
  },
  {
    id: 'acrylic-nails',
    name: 'Acrylic Nail Artistry',
    duration: '1.5–2 hrs',
    priceFrom: 'Rs. 4,500',
    description: 'Full acrylic set styled to complement your new color.',
  },
]

// Every appointment day, arrivals are taken on a first-come, first-served
// basis within the 12:30–1:30 PM window (see the Appointment Guide page).
// These are the check-in slots offered in the booking flow.
export const arrivalSlots = ['12:30 PM', '12:45 PM', '1:00 PM', '1:15 PM', '1:30 PM']

export const reviews = [
  {
    name: 'Hira Ajaz',
    rating: 5,
    service: 'Hair Coloring',
    quote:
      "Absolutely obsessed with my new champagne blonde by Meryam Asghar ✨ She truly listens to every concern, guides you honestly about what actually suits you, and prioritizes your hair health throughout the entire process... Meryam and her team are genuinely hair magicians...",
  },
  {
    name: 'Anumta Afridi',
    rating: 5,
    service: 'Hair Coloring',
    quote:
      "I Love meryam she is absolutely crushing it as a hair color artist in Karachi! Seriously, she's hands down the best in the game. Her talent for color is just unreal... And her nature omgh she is such a sweetheart...",
  },
  {
    name: 'Asra Saeed',
    rating: 5,
    service: 'Hair Coloring & Acrylic Nails',
    quote:
      "Had an appointment with Meryem for hair dye along with my sisters, and hands down, it was the best experience we've all had. The staff was extremely helpful and hardworking... Also a shoutout to her staff for an amazing Acrylic Nail services!",
  },
]

export const socialLinks = [
  { platform: 'Instagram', handle: 'Meryamasgharhairartistry', url: 'https://instagram.com/Meryamasgharhairartistry' },
  { platform: 'Snapchat', handle: 'meryamasghar', url: 'https://snapchat.com/add/meryamasghar' },
  { platform: 'TikTok', handle: 'Meryamasghar', url: 'https://tiktok.com/@Meryamasghar' },
  { platform: 'Facebook', handle: 'meryamasgharhaircolorist', url: 'https://facebook.com/meryamasgharhaircolorist' },
  { platform: 'Linktree', handle: 'meryamasgharhairartistry', url: 'https://linktr.ee/meryamasgharhairartistry' },
]

// All imagery is self-hosted from /public/images so the site never depends
// on an external CDN (Instagram/Facebook links expire and block hotlinking).
// See public/images/README.md for the exact files to drop in.
export const heroImage = '/images/hero.jpg'

export const founderImage = '/images/founder.jpg'

export const galleryImages = [
  { src: '/images/gallery-1.jpg', alt: 'Champagne blonde balayage hair coloring result' },
  { src: '/images/gallery-2.jpg', alt: 'Colorist applying highlights in a styling chair' },
  { src: '/images/gallery-3.jpg', alt: 'Soft champagne highlights on long hair' },
  { src: '/images/gallery-4.jpg', alt: 'Luxurious acrylic nail set in warm tones' },
  { src: '/images/gallery-5.jpg', alt: 'Editorial portrait of a finished hair color transformation' },
  { src: '/images/gallery-6.jpg', alt: 'Salon styling station with warm studio light' },
]
