import { SKYBLOCK_PORTFOLIO_URL } from "@/constants";
import styles from "./SkyblockPortfolio.module.css";

export default function SkyblockPortfolio() {
  return (
    <section
      id="skyblock-portfolio"
      aria-labelledby="skyblock-portfolio-heading"
      className="px-6 py-14 sm:px-10"
    >
      <div className={`${styles.panel} mx-auto max-w-5xl`}>
        <div>
          <p className={styles.eyebrow}>AN ALTERNATIVE EXPERIENCE</p>
          <h2 id="skyblock-portfolio-heading" className={styles.heading}>
            Skyblock Portfolio
          </h2>
          <p className="max-w-xl font-mono text-sm leading-relaxed sm:text-base">
            Explore my projects, skills and journey in an interactive
            Minecraft-inspired 3D world.
          </p>
        </div>
        <a
          className={styles.cta}
          href={SKYBLOCK_PORTFOLIO_URL}
          target="_blank"
          rel="noopener noreferrer"
        >
          Enter World <span aria-hidden="true">↗</span>
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </div>
    </section>
  );
}
