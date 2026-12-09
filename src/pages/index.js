import React from "react";
import clsx from "clsx";
import Link from "@docusaurus/Link";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import Layout from "@theme/Layout";

import styles from "./index.module.css";

export default function Home() {
  const { siteConfig } = useDocusaurusContext();

  return (
    <Layout
      title={siteConfig.title}
      description="Docs for Compass Calendar"
    >
      <main className={styles.heroBanner}>
        <div className={styles.heroPanel}>
          <h1 className={styles.title}>{siteConfig.title}</h1>
          <p className={styles.subtitle}>{siteConfig.tagline}</p>
          <div className={styles.buttons}>
            <Link className={clsx(styles.button, styles.primary)} to="/docs/">
              Read the Docs
            </Link>
            <Link
              className={styles.button}
              href="https://github.com/SwitchbackTech/compass"
            >
              Read the Code
            </Link>
          </div>
        </div>
      </main>
    </Layout>
  );
}
