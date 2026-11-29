import { PortfolioVideo } from "@/components/sections/PortfolioVideo";
import { Section } from "@/components/ui/Section";
import { portfolioVideo } from "@/content/works";

/** 30秒の紹介動画（/profile に表示）。 */
export function ProfileVideo() {
  return (
    <Section id="portfolio-video">
      <PortfolioVideo
        summary={portfolioVideo.summary}
        src={portfolioVideo.src}
        poster={portfolioVideo.poster}
        posterAlt={portfolioVideo.posterAlt}
      >
        <p id="portfolio-video-description" className="text-sm leading-relaxed text-fg">
          {portfolioVideo.description}
        </p>
        <p className="mt-3 text-xs leading-relaxed text-muted">
          {portfolioVideo.note}
        </p>
      </PortfolioVideo>
    </Section>
  );
}
