/**
 * Every word on the site lives here.
 *
 * TO CHANGE THE PHOTOGRAPHS: drop the files into /public/gallery and replace the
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
    scratchHint: 'Scratch to unveil their eternal bond',
    revealed: 'Days of beautiful chaos',
  },

  hero: {
    above: 'Together with their families',
    below: 'Invite you to celebrate their wedding',
  },

  countdown: {
    title: 'Counting down to Hast Melaap',
    target: '2027-02-25T12:42:00+05:30', // India time
  },

  familiesTitle: 'Lovingly hosted by',
  families: [
    {
      parents: ['Mr Ashwinkumar Haribhai Joshi', 'Mrs Ila Ashwinkumar Joshi'],
    },
    {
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
        { id: 'jaanaagman', name: 'Jaan Aagman', time: '10:00 AM' },
        { id: 'hastmelaap', name: 'Hast Melaap', time: '12:42 PM' },
        { id: 'vidaai', name: 'Vidaai', time: '3:30 PM' },
      ],
    },
  ],

  gallery: {
    title: 'Captured with Love',
    items: [
      { src: '/gallery/temple-walk.webp', width: 900, height: 1600, alt: 'Riddhi and Kuldeep walking hand in hand in front of a temple' },
      { src: '/gallery/fairy-lights.webp', width: 1600, height: 1065, alt: 'Riddhi and Kuldeep embracing beneath strings of lights' },
      { src: '/gallery/sunset-silhouette.webp', width: 1600, height: 1065, alt: 'Riddhi and Kuldeep with their foreheads together at sunset' },
      { src: '/gallery/garden-stroll.webp', width: 1065, height: 1600, alt: 'Riddhi and Kuldeep strolling hand in hand through a garden' },
      { src: '/gallery/cafe.webp', width: 1600, height: 1065, alt: 'Riddhi and Kuldeep sitting together in a bright cafe' },
      { src: '/gallery/holding-hands.webp', width: 1600, height: 1065, alt: 'Riddhi and Kuldeep holding hands beneath strings of lights' },
      { src: '/gallery/beach-walk.webp', width: 1600, height: 1065, alt: 'Riddhi and Kuldeep walking along the beach at sunset' },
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
    title: 'The Blessed Premise',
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
