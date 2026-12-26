import { CtaBand } from "@/components/cta-band";
import { Explore } from "@/components/sections/explore";
import { HomeMap } from "@/components/sections/home-map";
import { Intro } from "@/components/sections/intro";

export default function Home() {
  return (
    <>
      <Intro />
      <HomeMap />
      <Explore />
      <CtaBand />
    </>
  );
}
