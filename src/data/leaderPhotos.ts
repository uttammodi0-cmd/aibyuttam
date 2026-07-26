import l1 from "@/assets/leaders/leader-01.jpg.asset.json";
import l2 from "@/assets/leaders/leader-02.jpg.asset.json";
import l3 from "@/assets/leaders/leader-03.jpg.asset.json";
import l4 from "@/assets/leaders/leader-04.jpg.asset.json";
import l5 from "@/assets/leaders/leader-05.jpg.asset.json";
import l6 from "@/assets/leaders/leader-06.jpg.asset.json";
import l7 from "@/assets/leaders/leader-07.jpg.asset.json";
import l8 from "@/assets/leaders/leader-08.jpg.asset.json";
import l9 from "@/assets/leaders/leader-09.jpg.asset.json";
import l10 from "@/assets/leaders/leader-10.jpg.asset.json";
import l11 from "@/assets/leaders/leader-11.jpg.asset.json";
import l12 from "@/assets/leaders/leader-12.jpg.asset.json";
import l13 from "@/assets/leaders/leader-13.jpg.asset.json";
import l14 from "@/assets/leaders/leader-14.jpg.asset.json";

export interface LeaderPhoto {
  url: string;
  title: string;
}

export const leaderPhotos: LeaderPhoto[] = [
  { url: l1.url, title: "With CA. Bimal Jain & CA. Anuj Goyal Ji" },
  { url: l2.url, title: "With CA. Abhishek Jain" },
  { url: l3.url, title: "With CA. Abhishek Raja Ram" },
  { url: l4.url, title: "With CA. Abhishek Jain" },
  { url: l5.url, title: "With CA. Ankit Somani" },
  { url: l6.url, title: "With CIRC Chairman & Students" },
  { url: l7.url, title: "With CIRC Chairman CA. Ankur Goyal" },
  { url: l8.url, title: "At a Professional Forum" },
  { url: l9.url, title: "With ICAI Past President CA. Nanda Ji" },
  { url: l10.url, title: "With ICAI Past President CA. Ranjeet Ji" },
  { url: l11.url, title: "With ICAI President & Past President" },
  { url: l12.url, title: "With NIRC Past Chairmen" },
  { url: l13.url, title: "With ICAI Past President CS. Nanda Ji" },
  { url: l14.url, title: "With ICAI President" },
];
