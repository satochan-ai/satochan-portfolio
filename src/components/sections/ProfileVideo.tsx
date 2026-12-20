import { PortfolioVideo } from "@/components/sections/PortfolioVideo";
import { portfolioVideo } from "@/content/works";

/**
 * 30秒の紹介動画（トップページに表示）。
 * 直前の制作実績の要約に続けて見せるため、独立したセクションの上下余白は付けない。
 */
export function ProfileVideo() {
  return (
    <section
      id="portfolio-video"
      aria-label={portfolioVideo.summary}
      className="bg-surface pb-24 sm:pb-32"
    >
      <div className="mx-auto w-full max-w-page px-5 sm:px-8">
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
      </div>
    </section>
  );
}
