export type Availability = "now" | "later"

export type Worker = {
  id: string
  name: string
  skill: string
  skills: string[]
  distanceKm: number
  hourlyRate: number
  rating: number
  reviewsCount: number
  availability: Availability
  suitabilityScore: number
  experienceYears: number
  location: string
  workingHours: string
  initials: string
  reviewTags: string[]
  recentReviews: {
    author: string
    rating: number
    comment: string
    timestamp: string
  }[]
  whyMatch: {
    skillMatch: boolean
    distanceMatch: boolean
    availabilityMatch: boolean
    ratingMatch: boolean
  }
}

export const workers: Worker[] = [
  {
    id: "rajesh-kumar",
    name: "Rajesh Kumar",
    skill: "Plumber",
    skills: ["Plumbing", "Pipe Fitting", "Leak Repair", "Bathroom Fittings"],
    distanceKm: 1.8,
    hourlyRate: 350,
    rating: 4.8,
    reviewsCount: 124,
    availability: "now",
    suitabilityScore: 94,
    experienceYears: 8,
    location: "Koramangala, Bengaluru",
    workingHours: "Mon–Sat, 8:00 AM – 8:00 PM",
    initials: "RK",
    reviewTags: ["On Time", "Skilled Work", "Good Behaviour", "Tidy Workspace"],
    recentReviews: [
      {
        author: "Priya S.",
        rating: 5,
        comment: "Rajesh fixed a stubborn kitchen leak in under 30 minutes. Very professional and tidy.",
        timestamp: "2 days ago",
      },
      {
        author: "Arjun M.",
        rating: 5,
        comment: "Great work installing the new bathroom fittings. Reasonable pricing too.",
        timestamp: "1 week ago",
      },
      {
        author: "Neha R.",
        rating: 4,
        comment: "On time and friendly. Will book again for plumbing issues.",
        timestamp: "2 weeks ago",
      },
    ],
    whyMatch: { skillMatch: true, distanceMatch: true, availabilityMatch: true, ratingMatch: true },
  },
  {
    id: "anita-desai",
    name: "Anita Desai",
    skill: "Electrician",
    skills: ["Electrical Wiring", "Switch Repair", "Fan Installation", "Inverter Setup"],
    distanceKm: 2.4,
    hourlyRate: 400,
    rating: 4.9,
    reviewsCount: 87,
    availability: "now",
    suitabilityScore: 91,
    experienceYears: 6,
    location: "HSR Layout, Bengaluru",
    workingHours: "Mon–Sun, 9:00 AM – 7:00 PM",
    initials: "AD",
    reviewTags: ["On Time", "Skilled Work", "Good Behaviour", "Honest Pricing"],
    recentReviews: [
      {
        author: "Vikram T.",
        rating: 5,
        comment: "Anita re-wired the entire kitchen safely. Excellent attention to detail.",
        timestamp: "3 days ago",
      },
      {
        author: "Shreya K.",
        rating: 5,
        comment: "Quick and very knowledgeable. Explained everything clearly.",
        timestamp: "5 days ago",
      },
      {
        author: "Rahul P.",
        rating: 4,
        comment: "Fixed a tricky inverter issue. Honest about pricing.",
        timestamp: "2 weeks ago",
      },
    ],
    whyMatch: { skillMatch: true, distanceMatch: true, availabilityMatch: true, ratingMatch: true },
  },
  {
    id: "suresh-patil",
    name: "Suresh Patil",
    skill: "Carpenter",
    skills: ["Furniture Repair", "Modular Kitchen", "Door Fitting", "Polishing"],
    distanceKm: 3.6,
    hourlyRate: 320,
    rating: 4.6,
    reviewsCount: 56,
    availability: "later",
    suitabilityScore: 82,
    experienceYears: 10,
    location: "Indiranagar, Bengaluru",
    workingHours: "Mon–Sat, 10:00 AM – 6:00 PM",
    initials: "SP",
    reviewTags: ["Skilled Work", "Good Behaviour", "Detail Oriented"],
    recentReviews: [
      {
        author: "Megha L.",
        rating: 5,
        comment: "Beautiful finish on our wardrobe doors. Highly skilled.",
        timestamp: "1 week ago",
      },
      {
        author: "Kunal D.",
        rating: 4,
        comment: "Took a bit longer than expected but the quality is great.",
        timestamp: "2 weeks ago",
      },
      {
        author: "Tara N.",
        rating: 5,
        comment: "Fixed our broken dining table like new. Recommended.",
        timestamp: "3 weeks ago",
      },
    ],
    whyMatch: { skillMatch: true, distanceMatch: true, availabilityMatch: false, ratingMatch: true },
  },
  {
    id: "lakshmi-iyer",
    name: "Lakshmi Iyer",
    skill: "House Cleaner",
    skills: ["Deep Cleaning", "Kitchen Cleaning", "Bathroom Sanitization", "Move-out Cleaning"],
    distanceKm: 1.2,
    hourlyRate: 280,
    rating: 4.7,
    reviewsCount: 142,
    availability: "now",
    suitabilityScore: 89,
    experienceYears: 5,
    location: "BTM Layout, Bengaluru",
    workingHours: "Mon–Sun, 7:00 AM – 6:00 PM",
    initials: "LI",
    reviewTags: ["On Time", "Thorough", "Good Behaviour", "Trustworthy"],
    recentReviews: [
      {
        author: "Ananya G.",
        rating: 5,
        comment: "Spotless deep clean of our 2BHK. Very thorough and polite.",
        timestamp: "1 day ago",
      },
      {
        author: "Rohan B.",
        rating: 5,
        comment: "Great move-in cleaning service. House looked brand new.",
        timestamp: "4 days ago",
      },
      {
        author: "Sana M.",
        rating: 4,
        comment: "Reliable and on time. Will book regularly.",
        timestamp: "2 weeks ago",
      },
    ],
    whyMatch: { skillMatch: true, distanceMatch: true, availabilityMatch: true, ratingMatch: true },
  },
  {
    id: "imran-shaikh",
    name: "Imran Shaikh",
    skill: "AC Technician",
    skills: ["AC Service", "Gas Refilling", "Installation", "Repair"],
    distanceKm: 4.1,
    hourlyRate: 450,
    rating: 4.5,
    reviewsCount: 73,
    availability: "later",
    suitabilityScore: 78,
    experienceYears: 7,
    location: "Whitefield, Bengaluru",
    workingHours: "Mon–Sat, 9:00 AM – 8:00 PM",
    initials: "IS",
    reviewTags: ["Skilled Work", "Honest Pricing", "Good Behaviour"],
    recentReviews: [
      {
        author: "Devika H.",
        rating: 5,
        comment: "Fixed our AC cooling issue in one visit. Very knowledgeable.",
        timestamp: "1 week ago",
      },
      {
        author: "Karthik R.",
        rating: 4,
        comment: "Honest about what needed replacing. Fair pricing.",
        timestamp: "2 weeks ago",
      },
      {
        author: "Pooja V.",
        rating: 5,
        comment: "Quick gas refill, AC works like new now.",
        timestamp: "3 weeks ago",
      },
    ],
    whyMatch: { skillMatch: true, distanceMatch: false, availabilityMatch: false, ratingMatch: true },
  },
  {
    id: "divya-nair",
    name: "Divya Nair",
    skill: "Painter",
    skills: ["Interior Painting", "Texture Work", "Wall Putty", "Wood Polish"],
    distanceKm: 2.9,
    hourlyRate: 300,
    rating: 4.4,
    reviewsCount: 41,
    availability: "now",
    suitabilityScore: 85,
    experienceYears: 4,
    location: "Jayanagar, Bengaluru",
    workingHours: "Mon–Sat, 8:00 AM – 6:00 PM",
    initials: "DN",
    reviewTags: ["Detail Oriented", "Good Behaviour", "Clean Work"],
    recentReviews: [
      {
        author: "Manoj S.",
        rating: 5,
        comment: "Beautiful texture work in our living room. Very neat.",
        timestamp: "5 days ago",
      },
      {
        author: "Riya K.",
        rating: 4,
        comment: "Good finish. Took a day extra but worth it.",
        timestamp: "2 weeks ago",
      },
      {
        author: "Aditya J.",
        rating: 4,
        comment: "Polite and clean work area daily. Recommended.",
        timestamp: "1 month ago",
      },
    ],
    whyMatch: { skillMatch: true, distanceMatch: true, availabilityMatch: true, ratingMatch: true },
  },
]

export function getWorkerById(id: string): Worker | undefined {
  return workers.find((w) => w.id === id)
}

export const incomingJobRequests = [
  {
    id: "job-1",
    customerName: "Aarav Mehta",
    customerInitials: "AM",
    jobTitle: "Kitchen sink leak repair",
    location: "Koramangala 5th Block",
    distanceKm: 1.4,
    budget: 800,
    postedAt: "12 min ago",
    description: "Persistent leak under the kitchen sink. Need someone today if possible.",
  },
  {
    id: "job-2",
    customerName: "Sneha Reddy",
    customerInitials: "SR",
    jobTitle: "Bathroom tap replacement",
    location: "HSR Layout Sector 2",
    distanceKm: 3.2,
    budget: 1200,
    postedAt: "47 min ago",
    description: "Two old taps need replacement. New taps already purchased.",
  },
  {
    id: "job-3",
    customerName: "Vivek Sharma",
    customerInitials: "VS",
    jobTitle: "Geyser installation",
    location: "Indiranagar 100ft Road",
    distanceKm: 4.8,
    budget: 1500,
    postedAt: "2 hours ago",
    description: "Need a 25L geyser installed in the master bathroom.",
  },
  {
    id: "job-4",
    customerName: "Kavya Iyer",
    customerInitials: "KI",
    jobTitle: "Pipe fitting work",
    location: "BTM 2nd Stage",
    distanceKm: 2.1,
    budget: 950,
    postedAt: "3 hours ago",
    description: "Need new pipe fittings for the washing machine inlet.",
  },
]

export const workerOwnReviews = [
  {
    id: "rev-1",
    author: "Priya S.",
    authorInitials: "PS",
    rating: 5,
    comment: "Rajesh fixed a stubborn kitchen leak in under 30 minutes. Very professional and tidy.",
    timestamp: "2 days ago",
    job: "Kitchen Leak Repair",
  },
  {
    id: "rev-2",
    author: "Arjun M.",
    authorInitials: "AM",
    rating: 5,
    comment: "Great work installing the new bathroom fittings. Reasonable pricing too.",
    timestamp: "1 week ago",
    job: "Bathroom Fittings",
  },
  {
    id: "rev-3",
    author: "Neha R.",
    authorInitials: "NR",
    rating: 4,
    comment: "On time and friendly. Will book again for plumbing issues.",
    timestamp: "2 weeks ago",
    job: "Tap Replacement",
  },
]
