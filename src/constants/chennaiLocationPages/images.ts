import { ECR_PAGE_IMAGES } from "@/constants/profileImages";
import pune5 from "@/assets/pune/5.jpeg";
import pune6 from "@/assets/pune/6.jpeg";
import pune7 from "@/assets/pune/7.jpeg";
import pune8 from "@/assets/pune/8.jpeg";
import pune9 from "@/assets/pune/9.jpeg";
import hotelH1 from "@/assets/hotels/h1.jpg";
import hotelH3 from "@/assets/hotels/h3.jpg";
import whitefield3 from "@/assets/white-filed/3.jpeg";
import whitefield5 from "@/assets/white-filed/5.jpeg";
import model1 from "@/assets/models/1.jpg";
import model2 from "@/assets/models/2.jpg";
import model3 from "@/assets/models/3.jpg";
import model4 from "@/assets/models/4.jpg";
import model5 from "@/assets/models/5.jpg";
import model6 from "@/assets/models/6.jpg";

/** Cycle images for alternating story sections (T Nagar pattern). */
export function cycleChennaiSectionImages(index: number): string {
  const pool = [
    ECR_PAGE_IMAGES.hero.src,
    ...ECR_PAGE_IMAGES.sections.map((s) => s.src),
    pune7,
    pune8,
    pune9,
    pune5,
    pune6,
    hotelH1,
    hotelH3,
    whitefield3,
    whitefield5,
    model1,
    model2,
    model3,
    model4,
    model5,
    model6,
  ];
  return pool[index % pool.length];
}
