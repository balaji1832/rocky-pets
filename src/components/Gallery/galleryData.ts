export type GalleryCategory = "Stay" | "Groom" | "Play" | "Quiet Moments";

export type GalleryItem = {
  src: string;
  alt: string;
  title: string;
  detail: string;
  category: GalleryCategory;
  cardClass: string;
};

export const galleryItems: GalleryItem[] = [
  {
    src: "/images/gallery-01-indie-courtyard.png",
    alt: "Illustrative image of an Indian pariah dog beneath jasmine in a Chennai courtyard",
    title: "Courtyard Confidence",
    detail: "Indian Pariah Dog",
    category: "Quiet Moments",
    cardClass: "lg:col-span-5 lg:h-[600px]",
  },
  {
    src: "/images/gallery-02-golden-garden.png",
    alt: "Illustrative image of a golden retriever running through a leafy garden",
    title: "Garden Zoomies",
    detail: "Golden Retriever",
    category: "Play",
    cardClass: "lg:col-span-7 lg:h-[600px]",
  },
  {
    src: "/images/gallery-03-beagle-boarding.png",
    alt: "Illustrative image of a beagle sleeping in a home-style room",
    title: "The Best Kind of Tired",
    detail: "Beagle",
    category: "Stay",
    cardClass: "lg:col-span-4 lg:h-[360px]",
  },
  {
    src: "/images/gallery-04-cocker-groomed.png",
    alt: "Illustrative portrait of a freshly groomed black and white cocker spaniel",
    title: "Fresh & Fluffy",
    detail: "Cocker Spaniel",
    category: "Groom",
    cardClass: "lg:col-span-4 lg:h-[360px]",
  },
  {
    src: "/images/gallery-05-labrador-swim.png",
    alt: "Illustrative image of a chocolate Labrador enjoying the water",
    title: "A Happy Splash",
    detail: "Chocolate Labrador",
    category: "Play",
    cardClass: "lg:col-span-4 lg:h-[360px]",
  },
  {
    src: "/images/gallery-06-shihtzu-veranda.png",
    alt: "Illustrative portrait of a freshly groomed Shih Tzu on a cane bench",
    title: "Veranda Portrait",
    detail: "Shih Tzu",
    category: "Groom",
    cardClass: "lg:col-span-4 lg:h-[460px]",
  },
  {
    src: "/images/gallery-07-dachshund-garden.png",
    alt: "Illustrative image of a dachshund exploring herbs in a garden",
    title: "Follow Your Nose",
    detail: "Dachshund",
    category: "Play",
    cardClass: "lg:col-span-8 lg:h-[460px]",
  },
  {
    src: "/images/gallery-08-puppy-play.png",
    alt: "Illustrative image of a Labrador puppy and indie puppy playing together",
    title: "New Best Friends",
    detail: "Labrador & Indie Puppies",
    category: "Play",
    cardClass: "lg:col-span-7 lg:h-[440px]",
  },
  {
    src: "/images/gallery-09-indie-puppies.png",
    alt: "Illustrative image of two Indian indie puppies sleeping nose to nose",
    title: "Nap Partners",
    detail: "Indie Puppies",
    category: "Stay",
    cardClass: "lg:col-span-5 lg:h-[440px]",
  },
  {
    src: "/images/gallery-10-senior-sunset.png",
    alt: "Illustrative portrait of a senior Indian mixed-breed dog at sunset",
    title: "Golden Hour, Gentle Heart",
    detail: "Senior Indie",
    category: "Quiet Moments",
    cardClass: "lg:col-span-12 lg:h-[500px]",
  },
];
