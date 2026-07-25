import n1 from "@/assets/news/news-1.json";
import n2 from "@/assets/news/news-2.json";
import n3 from "@/assets/news/news-3.json";
import n4 from "@/assets/news/news-4.json";
import n5 from "@/assets/news/news-5.json";
import n6 from "@/assets/news/news-6.json";
import n7 from "@/assets/news/news-7.json";
import n8 from "@/assets/news/news-8.json";
import n9 from "@/assets/news/news-9.json";
import n10 from "@/assets/news/news-10.json";
import n11 from "@/assets/news/news-11.json";
import n12 from "@/assets/news/news-12.json";
import n13 from "@/assets/news/news-13.json";
import n14 from "@/assets/news/news-14.json";
import n15 from "@/assets/news/news-15.json";
import n16 from "@/assets/news/news-16.json";

export interface NewsClipping {
  id: string;
  url: string;
  title: string;
  place: string;
  category: "Press Coverage" | "Sessions & Seminars" | "Recognition";
}

export const newsClippings: NewsClipping[] = [
  { id: "n1", url: n1.url, title: "AI session coverage — Bareilly", place: "Bareilly", category: "Sessions & Seminars" },
  { id: "n2", url: n2.url, title: "Professional felicitation coverage", place: "Jaipur", category: "Recognition" },
  { id: "n3", url: n3.url, title: "AI awareness programme — Jhansi", place: "Jhansi", category: "Sessions & Seminars" },
  { id: "n4", url: n4.url, title: "AI for professionals — Moradabad", place: "Moradabad", category: "Sessions & Seminars" },
  { id: "n5", url: n5.url, title: "Press coverage on AI in the CA profession", place: "Rajasthan", category: "Press Coverage" },
  { id: "n6", url: n6.url, title: "Newspaper coverage — Nokha", place: "Nokha", category: "Press Coverage" },
  { id: "n7", url: n7.url, title: "Newspaper coverage — Nokha", place: "Nokha", category: "Press Coverage" },
  { id: "n8", url: n8.url, title: "Local press feature — Nokha", place: "Nokha", category: "Press Coverage" },
  { id: "n9", url: n9.url, title: "Hometown recognition — Nokha", place: "Nokha", category: "Recognition" },
  { id: "n10", url: n10.url, title: "Media clipping — AI training programme", place: "India", category: "Sessions & Seminars" },
  { id: "n11", url: n11.url, title: "Media clipping — AI training programme", place: "India", category: "Sessions & Seminars" },
  { id: "n12", url: n12.url, title: "Media clipping — knowledge session", place: "India", category: "Sessions & Seminars" },
  { id: "n13", url: n13.url, title: "Press note — ICAI platform session", place: "India", category: "Press Coverage" },
  { id: "n14", url: n14.url, title: "Press note — professional forum", place: "India", category: "Press Coverage" },
  { id: "n15", url: n15.url, title: "Press note — AI evangelism", place: "India", category: "Press Coverage" },
  { id: "n16", url: n16.url, title: "Press note — professional achievement", place: "India", category: "Recognition" },
];

export const newsCategories = [
  "All",
  "Press Coverage",
  "Sessions & Seminars",
  "Recognition",
] as const;
