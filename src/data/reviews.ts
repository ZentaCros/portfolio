// Reviews copied word for word from my Fiverr profile (video-editing orders, 2022 and 2023).
// Long reviews are cut at the end of a full sentence, never edited.

export type Review = {
  name: string;
  country: string;
  rating: number;
  text: string;
  repeat?: boolean;
};

export const reviews: Review[] = [
  {
    name: "Kinda Lame Crew",
    country: "United States",
    rating: 5,
    repeat: true,
    text: "I just wanted to take a moment to thank you for your hard work and dedication on my video. Your skills as a video editor truly made a difference in the final product and I am extremely grateful for your contribution.",
  },
  { name: "tsufunk2005", country: "United States", rating: 5, text: "It was great and will be using him on future projects" },
  { name: "Kinda Lame Crew", country: "United States", rating: 5, repeat: true, text: "Amazing work as always never disappointed" },
  { name: "mohamed330", country: "United States", rating: 5, text: "Great work will be working with you again." },
  { name: "Kinda Lame Crew", country: "United States", rating: 5, repeat: true, text: "Literally the best" },
  { name: "realtimefortea", country: "United States", rating: 5, text: "Good seller, very communicative." },
  { name: "tywillette", country: "United States", rating: 3.7, text: "He was Great at communicating." },
];
