import type { CityAreaImage } from "@/constants/cityAreaPages/types";
import { ESCORTS_PROFILE_IMAGES } from "@/constants/escortsProfileImages";
import { escortsRosterImagesForArea } from "@/constants/escortsProfileRoster";
import profile01 from "@/assets/profiles/1.webp";
import profile02 from "@/assets/profiles/2.webp";
import profile03 from "@/assets/profiles/3.webp";
import profile04 from "@/assets/profiles/4.webp";
import profile05 from "@/assets/profiles/5.webp";
import profile06 from "@/assets/profiles/6.webp";
import profile07 from "@/assets/profiles/7.jpg";
import profile08 from "@/assets/profiles/8.webp";
import profile09 from "@/assets/profiles/9.webp";
import profile12 from "@/assets/profiles/12.webp";
import profile13 from "@/assets/profiles/13.webp";
import profile14 from "@/assets/profiles/14.webp";
import profile15 from "@/assets/profiles/15.webp";
import profile16 from "@/assets/profiles/16.webp";
import profile17 from "@/assets/profiles/17.webp";
import profile22 from "@/assets/profiles/22.webp";
import whitefield1 from "@/assets/white-filed/1.jpeg";
import whitefield2 from "@/assets/white-filed/2.jpeg";
import whitefield3 from "@/assets/white-filed/3.jpeg";
import whitefield4 from "@/assets/white-filed/4.jpeg";
import whitefield5 from "@/assets/white-filed/5.jpeg";
import kor1 from "@/assets/kor/1.png";
import kor2 from "@/assets/kor/2.png";
import kor3 from "@/assets/kor/3.png";
import kor4 from "@/assets/kor/4.png";
import kor5 from "@/assets/kor/5.png";
import tajCoromandel1 from "@/assets/Taj Coromondel/1.jpeg";
import tajCoromandel2 from "@/assets/Taj Coromondel/2.jpeg";
import tajCoromandel3 from "@/assets/Taj Coromondel/3.jpeg";
import tajCoromandel4 from "@/assets/Taj Coromondel/4.jpeg";
import indiranagarNew1 from "@/assets/new/1.jpeg";
import indiranagarNew2 from "@/assets/new/2.jpeg";
import indiranagarNew3 from "@/assets/new/3.jpeg";
import thePark1 from "@/assets/The Park/1.jpeg";
import thePark2 from "@/assets/The Park/2.jpeg";
import thePark3 from "@/assets/The Park/3.jpeg";
import thePark4 from "@/assets/The Park/4.jpeg";
import jayanagarModel1 from "@/assets/models/1.jpg";
import jayanagarModel2 from "@/assets/models/2.jpg";
import jayanagarModel3 from "@/assets/models/3.jpg";
import jayanagarModel4 from "@/assets/models/4.jpg";
import bangaloreTajAirportModel from "@/assets/models/5.jpg";
import bangalore1 from "@/assets/bangalore/1.png";
import bangalore2 from "@/assets/bangalore/2.png";
import bangalore3 from "@/assets/bangalore/3.png";
import bangalore4 from "@/assets/bangalore/4.png";
import bangalore5 from "@/assets/bangalore/5.png";
import bangalore6 from "@/assets/bangalore/6.png";
import bangalore7 from "@/assets/bangalore/7.png";
import bangaloreEscortBuffet from "@/assets/hotels/h5.jpg";
import bangaloreBureauHotel from "@/assets/hotels/p1.png";
import hotelH2 from "@/assets/hotels/h2.jpg";
import tNagar1 from "@/assets/t nagar/1.jpeg";
import tNagar2 from "@/assets/t nagar/2.jpeg";
import tNagar3 from "@/assets/t nagar/3.jpeg";
import tNagar4 from "@/assets/t nagar/4.jpeg";
import tNagar5 from "@/assets/t nagar/5.jpeg";

function areaImage(src: string, alt: string): CityAreaImage {
  return { src, alt };
}

/** Eight images for city-area profile grids (default fallback). */
export const PROFILE_ROSTER_IMAGES = [...ESCORTS_PROFILE_IMAGES.slice(0, 8)];

export const BANGALORE_PAGE_IMAGES = {
  hero: bangalore1,
  sections: [bangalore2, bangalore3, bangaloreEscortBuffet],
  moodRefresh: bangalore4,
  dinnerDates: bangalore5,
  premiumCompanionship: bangalore6,
  foreignEscorts: bangalore7,
  tajAirport: bangaloreTajAirportModel,
  girlsBureau: bangaloreBureauHotel,
};

export const WHITEFIELD_PAGE_IMAGES = {
  hero: areaImage(
    whitefield1,
    "Whitefield escorts — verified Russian and international companions for discreet Bangalore tech-hub outcall",
  ),
  sections: [
    areaImage(
      whitefield2,
      "What makes Whitefield special — Russian escorts near ITPL and business hotels in East Bangalore",
    ),
    areaImage(
      whitefield3,
      "Whitefield escort services — dinner companionship and private hotel meetings near Marriott Whitefield",
    ),
    areaImage(
      whitefield4,
      "Why choose our companions in Whitefield — discreet professional outcall for tech executives",
    ),
    areaImage(
      whitefield5,
      "Whitefield nightlife — foreign companions for rooftop bars and late evenings in Bangalore East",
    ),
    areaImage(
      whitefield1,
      "Popular pubs and bars in Whitefield — escort company for ITPL Social and Brewsky evenings",
    ),
    areaImage(
      whitefield2,
      "Whitefield party scene — international companion for corporate events and weekend celebrations",
    ),
    areaImage(
      whitefield3,
      "Luxury hotels in Whitefield — discreet escort outcall to Vivanta, Leela Palace and Holiday Inn",
    ),
    areaImage(
      whitefield4,
      "Cultural events in Whitefield — foreign companions for food festivals and social gatherings",
    ),
  ],
  roster: escortsRosterImagesForArea("Whitefield"),
};

export const MG_ROAD_PAGE_IMAGES = {
  hero: areaImage(
    profile22,
    "MG Road escorts — Russian and female companions for discreet hotel outcall in Central Bangalore",
  ),
  sections: [
    areaImage(
      profile09,
      "What makes MG Road special — Russian escorts near Oberoi, Taj and Brigade Road nightlife",
    ),
    areaImage(
      profile12,
      "MG Road escort services — dinner dates, hotel outcall and overnight stays on MG Road",
    ),
    areaImage(
      profile13,
      "Popular MG Road destinations — female escorts for Church Street, Residency Road and Richmond Road",
    ),
    areaImage(
      profile14,
      "Why choose MG escorts — discreet companions for business travellers in Central Bangalore",
    ),
    areaImage(
      profile15,
      "MG Road electric nightlife — foreign escorts near rooftop bars and lounges",
    ),
    areaImage(
      profile16,
      "Trendy pubs on MG Road — escorts near Skyye Lounge, Toit and Church Street Social",
    ),
    areaImage(
      profile17,
      "MG Road party scene — Russian escorts for DJs, live music and after-parties",
    ),
    areaImage(
      profile22,
      "Luxury hotels on MG Road — discreet escort outcall to Oberoi, Taj West End and Leela Palace",
    ),
  ],
  roster: escortsRosterImagesForArea("MG Road"),
};

export const INDIRANAGAR_PAGE_IMAGES = {
  hero: areaImage(
    indiranagarNew1,
    "Indiranagar escorts — premier Russian and female companions for discreet hotel outcall in Bangalore",
  ),
  sections: [
    areaImage(
      indiranagarNew2,
      "What makes Indiranagar special — Russian escorts near 100 Feet Road nightlife and boutique hotels",
    ),
    areaImage(
      indiranagarNew3,
      "Indiranagar escort services — dinner dates, hotel outcall and overnight stays on CMH Road",
    ),
    areaImage(
      tajCoromandel1,
      "Popular Indiranagar destinations — female escorts for 12th Main, Domlur and HAL Road",
    ),
    areaImage(
      tajCoromandel2,
      "Why choose Indiranagar escorts — discreet foreign companions for business travellers",
    ),
    areaImage(
      tajCoromandel3,
      "Indiranagar electric nightlife — escorts near rooftop bars and craft breweries",
    ),
    areaImage(
      tajCoromandel4,
      "Trendy pubs in Indiranagar — companion for Toit, Bob's Bar and Windmills Craftworks",
    ),
    areaImage(
      indiranagarNew1,
      "Indiranagar party scene — Russian escorts for live music and themed nights",
    ),
    areaImage(
      indiranagarNew2,
      "Luxury hotels in Indiranagar — discreet outcall to Leela Palace, Oberoi and Vivanta",
    ),
  ],
  roster: escortsRosterImagesForArea("Indiranagar"),
};

export const JAYANAGAR_PAGE_IMAGES = {
  hero: areaImage(
    thePark1,
    "Jayanagar escorts — Russian and female companions for discreet hotel outcall in South Bangalore",
  ),
  sections: [
    areaImage(
      thePark2,
      "What makes Jayanagar special — Russian escorts near 4th Block shopping and quiet residential lanes",
    ),
    areaImage(
      thePark3,
      "Jayanagar escort services — dinner dates, hotel outcall and overnight stays in South Bangalore",
    ),
    areaImage(
      thePark4,
      "Popular Jayanagar destinations — female escorts for 11th Main, 9th Block and JP Nagar",
    ),
    areaImage(
      jayanagarModel1,
      "Why choose Jayanagar escorts — discreet companions for locals and business travellers",
    ),
    areaImage(
      jayanagarModel2,
      "Jayanagar growing nightlife — escorts near rooftop bars and craft breweries",
    ),
    areaImage(
      jayanagarModel3,
      "Trendy pubs in Jayanagar — companion for Permit Room, Byg Brewski and Brew Works",
    ),
    areaImage(
      jayanagarModel4,
      "Jayanagar party scene — Russian escorts for live music and themed nights",
    ),
    areaImage(
      thePark1,
      "Luxury hotels near Jayanagar — discreet outcall to Oberoi, Leela Palace and Taj West End",
    ),
  ],
  roster: escortsRosterImagesForArea("Jayanagar"),
};

export const MARATHAHALLI_PAGE_IMAGES = {
  hero: areaImage(
    kor5,
    "Marathahalli Russian escorts — discreet female companions for ORR hotels and serviced apartments",
  ),
  sections: [
    areaImage(
      kor1,
      "What makes Marathahalli special — Russian escorts for Outer Ring Road tech corridor and late nights",
    ),
    areaImage(
      kor2,
      "Marathahalli escort services — hotel outcall, dinner dates and overnight stays near IT parks",
    ),
    areaImage(
      kor3,
      "Popular Marathahalli destinations — female escorts for Brookefield, Kalamandir and Bellandur",
    ),
    areaImage(
      kor4,
      "Why choose Marathahalli escorts — discreet companions for business travellers on ORR",
    ),
    areaImage(
      kor5,
      "Marathahalli electric nightlife — escorts near rooftop bars and craft breweries",
    ),
    areaImage(
      kor3,
      "Trendy pubs in Marathahalli — companion for Black Pearl, Prost and Big Brewsky",
    ),
    areaImage(
      kor2,
      "Marathahalli party scene — Russian escorts for live music and themed nights",
    ),
    areaImage(
      kor1,
      "Luxury hotels in Marathahalli — discreet outcall to Marriott, Radisson Blu and Novotel",
    ),
  ],
  roster: escortsRosterImagesForArea("Marathahalli"),
};

import pune7 from "@/assets/pune/7.jpeg";
import pune8 from "@/assets/pune/8.jpeg";
import pune9 from "@/assets/pune/9.jpeg";
import hotelP1 from "@/assets/hotels/p1.png";
import hotelHero from "@/assets/hotels/h1.jpg";

export const ECR_PAGE_IMAGES = {
  hero: areaImage(
    pune8,
    "Russian escorts in ECR Chennai — coastal East Coast Road companion listings and local guide",
  ),
  sections: [
    areaImage(
      pune7,
      "Explore Russian escort services along Chennai East Coast Road — coastal dining and resort areas",
    ),
    areaImage(
      pune9,
      "Why ECR is popular — scenic East Coast Road resorts and weekend destinations near Chennai",
    ),
    areaImage(
      profile14,
      "Russian escort profiles in ECR — verified international companion for coastal Chennai outcall",
    ),
    areaImage(
      hotelHero,
      "Hotels and resorts near ECR Chennai — coastal stays along East Coast Road",
    ),
    areaImage(
      whitefield4,
      "Find escort listings in ECR — Neelankarai, Injambakkam and Kovalam neighbourhood guide",
    ),
    areaImage(
      hotelP1,
      "Romantic companionship evenings on ECR — coastal dining and private Chennai getaways",
    ),
  ],
  roster: escortsRosterImagesForArea("ECR Chennai"),
};

export const GUDUVANCHERY_PAGE_IMAGES = {
  hero: areaImage(
    whitefield4,
    "Russian escorts in Guduvanchery Chennai — companion listings near GST Road and southern Chennai",
  ),
  sections: [
    areaImage(
      whitefield5,
      "Discover Russian escort profiles in Guduvanchery — GST Road corridor listings Chennai",
    ),
    areaImage(
      profile15,
      "Romantic companionship in Guduvanchery — dinner and evening plans southern Chennai",
    ),
    areaImage(
      hotelH2,
      "Luxury hotels near Guduvanchery — premium stays along GST Road corridor",
    ),
    areaImage(
      indiranagarNew3,
      "Explore nearby locations from Guduvanchery — Vandalur, Sriperumbudur and GST Road towns",
    ),
  ],
};

export const MAHABALIPURAM_PAGE_IMAGES = {
  hero: areaImage(
    pune8,
    "Russian escorts in Mahabalipuram — coastal companion listings near Shore Temple and Chennai ECR",
  ),
  sections: [
    areaImage(
      pune9,
      "Romantic companionship in Mahabalipuram — seaside evenings and heritage coast near Chennai",
    ),
    areaImage(
      profile14,
      "Russian companion profiles in Mahabalipuram — premium listings Mamallapuram coastal area",
    ),
    areaImage(
      hotelHero,
      "Luxury beach resorts in Mahabalipuram — five-star coastal stays on East Coast Road",
    ),
    areaImage(
      pune7,
      "Explore Mahabalipuram attractions — Shore Temple, beaches and romantic coastal sightseeing",
    ),
  ],
};

export const SHOLINGANALLUR_PAGE_IMAGES = {
  hero: areaImage(
    indiranagarNew1,
    "Russian escorts in Sholinganallur Chennai — companion listings along the OMR IT corridor",
  ),
  sections: [
    areaImage(
      indiranagarNew2,
      "Discover Russian escort profiles in Sholinganallur — OMR corridor listings and discreet outcall",
    ),
    areaImage(
      profile16,
      "Romantic companionship in Sholinganallur — dinner and evening plans near Chennai IT parks",
    ),
    areaImage(
      hotelH2,
      "Luxury hotels near Sholinganallur — Novotel OMR and premium stays along Old Mahabalipuram Road",
    ),
    areaImage(
      whitefield3,
      "Explore Sholinganallur and OMR attractions — cafés, restaurants and nearby Chennai destinations",
    ),
  ],
};

export const VELACHERY_PAGE_IMAGES = {
  hero: areaImage(
    hotelH2,
    "Russian escorts in Velachery Chennai — premium companions near Phoenix Marketcity and south Chennai hotels",
  ),
  sections: [
    areaImage(
      thePark2,
      "Browse Russian escort listings in Velachery — south Chennai profiles and discreet outcall",
    ),
    areaImage(
      profile16,
      "Romantic companionship in Velachery — international escort for dinner and evening plans Chennai",
    ),
    areaImage(
      bangaloreEscortBuffet,
      "Hotels near Velachery Chennai — Westin, Sheraton and luxury stays on Main Road",
    ),
    areaImage(
      whitefield2,
      "Explore Velachery attractions — Phoenix Marketcity and nearby Chennai neighbourhoods",
    ),
  ],
  roster: escortsRosterImagesForArea("Velachery"),
};

export const T_NAGAR_PAGE_IMAGES = {
  hero: areaImage(
    tNagar1,
    "Russian escorts in T Nagar Chennai — companion listings near Pondy Bazaar and central luxury hotels",
  ),
  sections: [
    areaImage(
      tNagar2,
      "Browse Russian escort profiles in T Nagar — Pondy Bazaar corridor and discreet central Chennai outcall",
    ),
    areaImage(
      tNagar3,
      "Romantic companionship in T Nagar — evening plans near luxury hotels and shopping district",
    ),
    areaImage(
      tNagar4,
      "Luxury hotels in T Nagar — Residency Towers, The Accord Metropolitan and central Chennai stays",
    ),
    areaImage(
      tNagar5,
      "Explore T Nagar landmarks — Pondy Bazaar, retail streets and nearby Chennai neighbourhoods",
    ),
  ],
  roster: escortsRosterImagesForArea("T Nagar"),
};

export const NUNGAMBAKKAM_PAGE_IMAGES = {
  hero: areaImage(
    tajCoromandel1,
    "Russian escorts in Nungambakkam Chennai — Find profiles near Taj Coromandel and Anna Salai",
  ),
  sections: [
    areaImage(
      tajCoromandel2,
      "Browse Russian escort listings in Nungambakkam — central Chennai profiles and discreet outcall",
    ),
    areaImage(
      thePark1,
      "Romantic companionship in Nungambakkam — evening plans near The Park Chennai",
    ),
    areaImage(
      tajCoromandel3,
      "Luxury hotels in Nungambakkam — Taj Coromandel and romantic stays Anna Salai",
    ),
    areaImage(
      thePark4,
      "Explore Nungambakkam attractions — boutiques, cafés and nearby Chennai landmarks",
    ),
  ],
  roster: escortsRosterImagesForArea("Nungambakkam"),
};

export const KORAMANGALA_PAGE_IMAGES = {
  hero: areaImage(
    kor1,
    "Koramangala escorts — verified companions in Bangalore's nightlife and startup neighbourhood",
  ),
  sections: [
    areaImage(
      kor2,
      "What makes Koramangala special — Russian escorts for startup culture and late-night Bangalore dates",
    ),
    areaImage(
      kor3,
      "Koramangala escort services — dinner, food tours and private meetings across 1st–7th Block",
    ),
    areaImage(
      kor4,
      "Popular Koramangala destinations — foreign companions for 5th Block nightlife and café evenings",
    ),
    areaImage(
      kor5,
      "Why choose escorts in Koramangala — discreet outcall for entrepreneurs and travellers",
    ),
    areaImage(
      kor1,
      "Koramangala electric nightlife — international companion for bars and clubs in Central Bangalore",
    ),
    areaImage(
      kor2,
      "Trendy pubs in Koramangala — escort company for Toit, Social and Brewsky",
    ),
    areaImage(
      kor3,
      "Koramangala party scene — verified companion for DJs, live music and themed nights",
    ),
    areaImage(
      kor4,
      "Hotels in Koramangala — discreet escort outcall to Vivanta, Holiday Inn and Treebo",
    ),
  ],
  roster: escortsRosterImagesForArea("Koramangala"),
};

export const HSR_LAYOUT_PAGE_IMAGES = {
  hero: areaImage(
    bangalore1,
    "Russian escorts in HSR Layout, Bengaluru — location guide and verified companion profiles",
  ),
  sections: [
    areaImage(
      bangalore2,
      "Explore Russian escort profiles in HSR Layout — listings for southeastern Bengaluru outcall",
    ),
    areaImage(
      bangalore3,
      "Why choose HSR Layout — planned sectors, cafés and access to Koramangala and Bellandur",
    ),
    areaImage(
      bangalore4,
      "Agara Lake and green spaces near HSR Layout — neighbourhood guide for visitors",
    ),
    areaImage(
      bangalore5,
      "Restaurants and cafés in HSR Layout — Silaa Garden Cafe, Go Native and Tribes Coffee",
    ),
    areaImage(
      bangalore6,
      "Hotels near HSR Layout — Bloom Hotel Sector 3 and serviced stays in Bengaluru",
    ),
    areaImage(
      bangalore7,
      "Nearby Bengaluru localities from HSR Layout — Koramangala, BTM Layout and Sarjapur Road",
    ),
    areaImage(
      bangalore2,
      "Getting around HSR Layout — Outer Ring Road, buses and app-based taxis in Bengaluru",
    ),
    areaImage(
      bangalore3,
      "Russian escorts HSR Layout Bengaluru — respectful booking and clear profile information",
    ),
  ],
  roster: escortsRosterImagesForArea("HSR Layout"),
};
