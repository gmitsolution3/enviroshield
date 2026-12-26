import { BASE_HERO_SLIDES } from "@/lib/hero/slides";
import HeroSliderContent from "./HeroSliderContent";

export default function HeroSlider() {
  return <HeroSliderContent initialSlides={BASE_HERO_SLIDES} />;
}
