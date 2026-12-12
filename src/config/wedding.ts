export interface ResponsiveAsset {
  src540: string;
  src900: string;
  alt: string;
}

export interface WeddingEvent {
  id: 'sangeet' | 'engagement' | 'haldi' | 'wedding';
  chapterNumber: string;
  title: string;
  subtitle: string;
  dayNumber: string;
  monthYear: string;
  dayTimeLine: string;
  dateLabel: string;
  timeLabel: string;
  muhuratNote?: string;
  venueName: string;
  venueAddress: string;
  mapsUrl: string;
  calendarStartIso: string;
  calendarEndIso: string;
  calendarDescription: string;
  image: ResponsiveAsset;
}

export interface FamilyContact {
  name: string;
  relation: string;
  phoneDisplay: string;
  phoneRaw: string;
}

export interface MusicTrackOption {
  id: 'flute';
  title: string;
  raga: string;
  mood: string;
  src: string;
}

export interface WeddingConfig {
  invocation: {
    mantraTitle: string;
    shlokaLine1: string;
    shlokaLine2: string;
  };
  couple: {
    firstName1: string;
    lastName1: string;
    firstName2: string;
    lastName2: string;
    displayHeading: string;
    groomLine: string;
    groomParents: string;
    brideLine: string;
    brideParents: string;
    invitationLead: string;
    invitationBody: string;
    dateSummary: string;
    city: string;
  };
  countdownTargetIso: string;
  assets: {
    openingDoors: ResponsiveAsset;
    courtyardEntry: ResponsiveAsset;
    courtyardVideoSrc?: string;
    courtyardPoster?: string;
    heroWatercolor: ResponsiveAsset;
    familiesWatercolor: ResponsiveAsset;
    couplePortrait: ResponsiveAsset;
    ogImage: string;
  };
  events: WeddingEvent[];
  blessings: {
    heading: string;
    elders: string[];
    closingNote: string;
  };
  contacts: FamilyContact[];
  music: {
    defaultTrackId: MusicTrackOption['id'];
    tracks: MusicTrackOption[];
  };
}

const DEFAULT_MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Bliss+Farm+Dhaniyavi+Vadodara+Gujarat';

/**
 * CENTRAL WEDDING CONFIGURATION
 * All couple names, family details, event dates/venues, Maps links, contacts, and music live here.
 */
export const weddingConfig: WeddingConfig = {
  invocation: {
    mantraTitle: '|| Shree Ganeshaya Namah ||',
    shlokaLine1: 'Vakratunda Mahakaya Suryakoti Samaprabha',
    shlokaLine2: 'Nirvighnam Kurume Deva Sarvakaryeshu Sarvada',
  },
  couple: {
    firstName1: 'Saurabh',
    lastName1: 'Chavan',
    firstName2: 'Rutu',
    lastName2: 'Patel',
    displayHeading: 'Saurabh & Rutu',
    groomLine: 'Saurabh Chavan',
    groomParents: 'Son of Dr. Sandeep Chavan and Late Smt. Neeta Chavan',
    brideLine: 'Rutu Patel',
    brideParents: 'Daughter of Shri. Amit and Smt. Kalpana Patel',
    invitationLead: 'Together with our families, we invite you to the wedding of',
    invitationBody:
      'Your presence and heartfelt blessings are the greatest gift as our families come together to celebrate two joyful days in Vadodara.',
    dateSummary: '20 – 21 February 2027',
    city: 'Vadodara, Gujarat',
  },
  countdownTargetIso: '2027-02-21T18:00:00+05:30',
  assets: {
    openingDoors: {
      src540: '/assets/images/opening-doors-540.webp',
      src900: '/assets/images/opening-doors-900.webp',
      alt: 'Carved teakwood and antique brass royal palace doors',
    },
    courtyardEntry: {
      src540: '/assets/images/courtyard-entry-540.webp',
      src900: '/assets/images/courtyard-entry-900.webp',
      alt: 'Sunlit palace courtyard grounds with carved archway, marigold garlands, and reflecting pools',
    },
    courtyardVideoSrc: '/assets/video/courtyard-walkin.mp4',
    courtyardPoster: '/assets/images/courtyard-poster.webp',
    heroWatercolor: {
      src540: '/assets/images/wc-hero-540.webp',
      src900: '/assets/images/wc-hero-900.webp',
      alt: 'Watercolor half-concave sandstone palace arch and lakeside palace',
    },
    familiesWatercolor: {
      src540: '/assets/images/wc-families-540.webp',
      src900: '/assets/images/wc-families-900.webp',
      alt: 'Watercolor lake pavilion, rowboats, and lotus ghat steps',
    },
    couplePortrait: {
      src540: '/assets/images/couple-540.webp',
      src900: '/assets/images/couple-900.webp',
      alt: 'Illustrated portrait of Saurabh and Rutu beneath a carved marble arch',
    },
    ogImage: '/assets/images/og-share-card.jpg',
  },
  events: [
    {
      id: 'sangeet',
      chapterNumber: '01',
      title: 'Sangeet',
      subtitle: 'An Evening of Music & Celebration',
      dayNumber: '20',
      monthYear: 'FEB\n2027',
      dayTimeLine: 'SATURDAY · 6:00 PM',
      dateLabel: 'Saturday, 20 February 2027',
      timeLabel: '6:00 PM Onwards',
      venueName: 'Bliss Farm',
      venueAddress: 'Dhaniyavi, Vadodara, Gujarat',
      mapsUrl: DEFAULT_MAPS_URL,
      calendarStartIso: '2027-02-20T18:00:00+05:30',
      calendarEndIso: '2027-02-20T22:30:00+05:30',
      calendarDescription:
        'Sangeet Evening celebrating Saurabh & Rutu at Bliss Farm, Dhaniyavi, Vadodara, Gujarat.',
      image: {
        src540: '/assets/images/wc-sangeet-540.webp',
        src900: '/assets/images/wc-sangeet-900.webp',
        alt: 'Watercolor brass palace lanterns and twilight lakefront terrace',
      },
    },
    {
      id: 'engagement',
      chapterNumber: '02',
      title: 'Engagement',
      subtitle: 'Sakharpuda & Ring Ceremony',
      dayNumber: '20',
      monthYear: 'FEB\n2027',
      dayTimeLine: 'SATURDAY · 6:00 PM',
      dateLabel: 'Saturday, 20 February 2027',
      timeLabel: '6:00 PM Onwards',
      venueName: 'Bliss Farm',
      venueAddress: 'Dhaniyavi, Vadodara, Gujarat',
      mapsUrl: DEFAULT_MAPS_URL,
      calendarStartIso: '2027-02-20T18:00:00+05:30',
      calendarEndIso: '2027-02-20T21:00:00+05:30',
      calendarDescription:
        'Engagement Ceremony of Saurabh & Rutu at Bliss Farm, Dhaniyavi, Vadodara, Gujarat.',
      image: {
        src540: '/assets/images/wc-engagement-540.webp',
        src900: '/assets/images/wc-engagement-900.webp',
        alt: 'Watercolor marble palace eaves and lotus pond baradari',
      },
    },
    {
      id: 'haldi',
      chapterNumber: '03',
      title: 'Haldi',
      subtitle: 'Sacred Turmeric & Marigold Blessings',
      dayNumber: '21',
      monthYear: 'FEB\n2027',
      dayTimeLine: 'SUNDAY · 10:00 AM',
      dateLabel: 'Sunday, 21 February 2027',
      timeLabel: '10:00 AM Onwards',
      venueName: 'Bliss Farm',
      venueAddress: 'Dhaniyavi, Vadodara, Gujarat',
      mapsUrl: DEFAULT_MAPS_URL,
      calendarStartIso: '2027-02-21T10:00:00+05:30',
      calendarEndIso: '2027-02-21T13:00:00+05:30',
      calendarDescription:
        'Haldi Ceremony of Saurabh & Rutu at Bliss Farm, Dhaniyavi, Vadodara, Gujarat.',
      image: {
        src540: '/assets/images/wc-haldi-540.webp',
        src900: '/assets/images/wc-haldi-900.webp',
        alt: 'Watercolor marigold palace eaves and sunlit courtyard',
      },
    },
    {
      id: 'wedding',
      chapterNumber: '04',
      title: 'The Wedding',
      subtitle: 'Vivah Sanskar & Sacred Pheras',
      dayNumber: '21',
      monthYear: 'FEB\n2027',
      dayTimeLine: 'SUNDAY · 6:00 PM',
      dateLabel: 'Sunday, 21 February 2027',
      timeLabel: '6:00 PM Onwards',
      venueName: 'Bliss Farm',
      venueAddress: 'Dhaniyavi, Vadodara, Gujarat',
      mapsUrl: DEFAULT_MAPS_URL,
      calendarStartIso: '2027-02-21T18:00:00+05:30',
      calendarEndIso: '2027-02-21T22:30:00+05:30',
      calendarDescription:
        'Wedding Ceremony (Vivah Sanskar) of Saurabh & Rutu at Bliss Farm, Dhaniyavi, Vadodara, Gujarat.',
      image: {
        src540: '/assets/images/wc-wedding-540.webp',
        src900: '/assets/images/wc-wedding-900.webp',
        alt: 'Watercolor jasmine-and-rose arches and wedding mandap',
      },
    },
  ],
  blessings: {
    heading: 'With Loving Blessings From',
    elders: [
      'Dr. Sandeep Chavan & Late Smt. Neeta Chavan',
      'Shri. Amit & Smt. Kalpana Patel',
      'Chavan & Patel Parivar',
    ],
    closingNote: 'Your presence and blessings are all we seek.',
  },
  contacts: [
    {
      name: 'Dr. Sandeep Chavan',
      relation: 'Groom’s Father',
      phoneDisplay: '+91 94206 27340',
      phoneRaw: '+919420627340',
    },
    {
      name: 'Shri. Amit Patel',
      relation: 'Bride’s Father',
      phoneDisplay: '+91 98799 89811',
      phoneRaw: '+919879989811',
    },
  ],
  music: {
    defaultTrackId: 'flute',
    tracks: [
      {
        id: 'flute',
        title: 'Bansuri Folk Flute',
        raga: 'Classical Bansuri',
        mood: 'Bright & Melodic',
        src: '/assets/audio/flute.mp3',
      },
    ],
  },
};
