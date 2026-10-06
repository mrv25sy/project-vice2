import { createFileRoute } from "@tanstack/react-router";
import { Background } from "@/components/site/Background";
import { AnnouncementBar } from "@/components/site/AnnouncementBar";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { DropsSection, SinglesSection, BundlesSection, CustomWorkSection, StorySection, CommunitySection } from "@/components/site/Sections";
import { Footer } from "@/components/site/Footer";

const title = "Vice — Street calls, we answer";
const description = "Vice is a Syrian streetwear brand. Drops, singles and custom work, shipping to all Syrian governorates.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Background />
      <div className="relative z-10">
        <AnnouncementBar />
        <Navbar />
        <main>
          <Hero />
          <DropsSection />
          <SinglesSection />
          <BundlesSection />
          <CustomWorkSection />
          <StorySection />
          <CommunitySection />
        </main>
        <Footer />
      </div>
    </>
  );
}
