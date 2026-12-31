export type SiteImage = {
  id: string;
  src: string | null;
  alt: string;
  page: string;
  section: string;
  subject: string;
  ratio: string;
  dimensions: string;
  composition: string;
  required: boolean;
};
// IDs 01–10 are assigned permanently, and used by the six-page prototype.
// Never renumber or reuse retired IDs. Allocate new slots from 11 onward.
export const siteImages = {
  homeHero: {
    id: "01",
    src: null,
    alt: "",
    page: "Home",
    section: "Hero",
    subject: "Dogs at Vimaan Suan Foundation",
    ratio: "16 / 9",
    dimensions: "2400 × 1350",
    composition:
      "Dogs on the right; uncluttered space on the left for the headline. Keep key subjects within the central crop on mobile.",
    required: true,
  },
  homeIntroduction: {
    id: "02",
    src: null,
    alt: "",
    page: "Home",
    section: "Introduction",
    subject: "A moment at the foundation",
    ratio: "4 / 3",
    dimensions: "1200 × 900",
    composition:
      "A candid, welcoming view of the foundation. Keep the subject away from the edges.",
    required: true,
  },
  homeWork: {
    id: "03",
    src: null,
    alt: "",
    page: "Home",
    section: "Our work",
    subject: "The foundation’s work with dogs",
    ratio: "4 / 3",
    dimensions: "1200 × 900",
    composition:
      "An authentic activity approved by VSF, with a clear central subject.",
    required: true,
  },
  homeCats: {
    id: "04",
    src: null,
    alt: "",
    page: "Home",
    section: "Cat welfare partner",
    subject: "Cats from our independent partner",
    ratio: "4 / 3",
    dimensions: "1200 × 900",
    composition:
      "Partner-supplied photograph; leave room around the cats for responsive cropping.",
    required: true,
  },
  aboutHero: {
    id: "05",
    src: null,
    alt: "",
    page: "About",
    section: "Hero",
    subject: "Foundation or shelter setting",
    ratio: "16 / 9",
    dimensions: "1920 × 1080",
    composition: "Wide setting with text-safe space.",
    required: true,
  },
  aboutWork: {
    id: "06",
    src: null,
    alt: "",
    page: "About",
    section: "Work",
    subject: "People and animals at the foundation",
    ratio: "4 / 3",
    dimensions: "1200 × 900",
    composition: "Obtain consent for identifiable people.",
    required: true,
  },
  adoptIntroduction: {
    id: "07",
    src: null,
    alt: "",
    page: "Adopt",
    section: "Introduction",
    subject: "A VSF dog",
    ratio: "4 / 3",
    dimensions: "1200 × 900",
    composition: "General adoption imagery, not an individual listing.",
    required: true,
  },
  catsHero: {
    id: "08",
    src: null,
    alt: "",
    page: "Cats",
    section: "Hero",
    subject: "Secondary partner’s cats",
    ratio: "16 / 9",
    dimensions: "1920 × 1080",
    composition: "Partner-approved photograph with text-safe space.",
    required: true,
  },
  catsActivities: {
    id: "09",
    src: null,
    alt: "",
    page: "Cats",
    section: "Activities",
    subject: "Partner-approved activity",
    ratio: "4 / 3",
    dimensions: "1200 × 900",
    composition: "Use only once the partner has confirmed the activity.",
    required: false,
  },
  donateSupporting: {
    id: "10",
    src: null,
    alt: "",
    page: "Donate",
    section: "Supporting image",
    subject: "Foundation dogs",
    ratio: "4 / 3",
    dimensions: "1200 × 900",
    composition: "Warm, respectful image; no implied financial outcome.",
    required: false,
  },
} satisfies Record<string, SiteImage>;
export type ImageKey = keyof typeof siteImages;
