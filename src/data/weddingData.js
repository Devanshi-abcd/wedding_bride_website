/**
 * Every word on the site lives here.
 *
 * TO ADD REAL PHOTOGRAPHS: drop the files into /public/gallery and replace the
 * entries in `gallery.items`. `width` / `height` are the image's pixel size
 * (they reserve space so the page never jumps while loading).
 */
export const wedding = {
  couple: {
    bride: { first: 'Riddhi', full: 'Riddhi Joshi' },
    groom: { first: 'Kuldeep', full: 'Kuldeep Upadhyay' },
  },
  dates: '24 — 25 February 2027',

  opening: {
    label: 'A Wedding Invitation',
    hint: 'Tap to open',
    scratchTitle: 'Two souls, one beautiful journey.',
    scratchHint: 'Scratch the gold to reveal',
    revealed: 'Save the date',
  },

  hero: {
    above: 'Together with their families',
    below: 'Invite you to celebrate their wedding',
  },

  families: [
    {
      title: "Bride's Family",
      parents: ['Mr Ashwinkumar Haribhai Joshi', 'Mrs Ila Ashwinkumar Joshi'],
    },
    {
      title: "Groom's Family",
      parents: ['Mr Hiteshkumar Keshavlal Upadhyay', 'Mrs Toral Hiteshkumar Upadhyay'],
    },
  ],

  days: [
    {
      label: 'Day One',
      date: '24 February 2027',
      events: [
        { id: 'mandap', name: 'Mandap Muhurt', time: '9:00 AM' },
        { id: 'haldi', name: 'Haldi', time: '3:30 PM' },
        { id: 'sangeet', name: 'Ring Ceremony & Sangeet', time: '6:00 PM' },
      ],
    },
    {
      label: 'Day Two',
      date: '25 February 2027',
      events: [
        { id: 'hastmelaap', name: 'Hast Melaap', time: '11:30 AM' },
        { id: 'vidaai', name: 'Vidaai', time: '3:30 PM' },
      ],
    },
  ],

  gallery: {
    title: 'Painted Moments',
    items: [
      { src: '/gallery/plate-pavilion.webp', width: 1200, height: 1152, alt: 'Illustration of a couple beneath a rose-covered palace pavilion' },
      { src: '/gallery/plate-courtyard.webp', width: 760, height: 1520, alt: 'Illustration of brass lanterns and white roses in a courtyard' },
      { src: '/gallery/plate-promenade.webp', width: 900, height: 1226, alt: 'Illustration of a couple walking arm in arm' },
      { src: '/gallery/plate-lantern.webp', width: 720, height: 1210, alt: 'Illustration of a glowing lantern beneath a carved arch' },
      { src: '/gallery/plate-lake.webp', width: 1000, height: 704, alt: 'Illustration of a lake palace at sunset' },
      { src: '/gallery/plate-blossoms.webp', width: 760, height: 1552, alt: 'Illustration of a stone urn overflowing with blossoms' },
      { src: '/gallery/plate-sunset.webp', width: 1200, height: 719, alt: 'Illustration of a couple watching the sun set over a lake' },
    ],
  },

  venue: {
    name: 'Krishna Community Hall',
    lines: ['Garden Road, Mahuva - 364290', 'Bhavnagar, Gujarat, India.'],
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=' +
      encodeURIComponent('Krishna Community Hall, Garden Road, Mahuva 364290, Bhavnagar, Gujarat'),
  },

  homeAddress: {
    title: "Bride's Address",
    text: '22-B, "SHIV DARSHAN", Mahakali Nagar, opposite Maruti Hospital, Mahuva - 364290',
  },

  closing: {
    blessing: 'With the blessings of our families, we invite you to be part of our celebration.',
    thanks: 'Your presence will make our celebration even more special.',
  },

  nav: [
    { id: 'families', label: 'Families' },
    { id: 'celebrations', label: 'Celebrations' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'venue', label: 'Venue' },
  ],
};
