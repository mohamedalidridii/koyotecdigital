"use client";

import styles from "./NearshoreTeam.module.css";

import Copy from "@/components/Copy";
import SectionHeader from "@/components/SectionHeader";
import FocusAreas from "@/components/FocusAreas";
import CloudDiagram from "@/components/CloudDiagrams";
import RichText from "@/components/RichText";

import { useLang } from "@/lib/useLang";

// The team half of the nearshore page (LIFT relevance: a search for "nearshore DevOps" expects a team, not only an
// audit): how we work with yours once the audit is done. It reuses the /engagements cards and the shared working day
// chart of the consultant page; the data commitments are the ones of the FAQ. Copy: t.nearshoreTeam.
export default function NearshoreTeam() {
  const { t } = useLang();
  const c = t.nearshoreTeam;
  return (
    <section className={styles.team} data-umami-section="nearshoreTeam">
      <Copy variant="flicker">
        <SectionHeader bullet left={c.header[0]} right={c.header[1]} />
      </Copy>

      <div className={`container ${styles.head}`}>
        <Copy>
          <h2 className={styles.title}>{c.title}</h2>
        </Copy>
        <p className={styles.intro}>{c.intro}</p>
      </div>

      <div className={`container ${styles.modelsHead}`}>
        <h3 className={styles.h3}>{c.modelsTitle}</h3>
      </div>
      {/* Project and Run only: the audit card of /engagements gives another length than this page's 2-week audit */}
      <FocusAreas items="engagements" from={1} />
      <div className={`container ${styles.after}`}>
        <p className={styles.para}>{c.embedded}</p>
        <p className={styles.para}>
          <RichText text={c.costLink} />
        </p>
      </div>

      <div className={`container ${styles.cols}`}>
        <div>
          <h3 className={styles.h3}>{c.hoursTitle}</h3>
          <p className={styles.para}>{c.hoursCopy}</p>
          <div className={styles.chart}>
            <CloudDiagram type="nearshore" d={t.cloud.diagrams.nearshore} />
          </div>
        </div>
        <div>
          <h3 className={styles.h3}>{c.dataTitle}</h3>
          <ul className={styles.list}>
            {c.data.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
