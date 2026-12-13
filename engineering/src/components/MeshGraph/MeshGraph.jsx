"use client";

import styles from "./MeshGraph.module.css";

import { useState } from "react";
import Link from "next/link";

import { useLang } from "@/lib/useLang";

// What a managed-services page covers, drawn as a mesh: the subject in the middle, its parts around it, joined
// where one depends on another (content/managedMesh.js). The lines are one stretched SVG and the labels are
// HTML on top, so they stay readable on a phone. Pointing at or focusing a node lights its links; small dots
// run out from the centre (not with reduced motion). On the hub (`routes`) every node leads to its page.
export default function MeshGraph({ mesh, edges, routes = null }) {
  const { href } = useLang();
  const [active, setActive] = useState(null);
  const points = mesh.nodes.map((_, i) => ring(i, mesh.nodes.length));
  const near = (i) => i === active || edges.some(([a, b]) => (a === active && b === i) || (b === active && a === i));
  const state = (lit) => (active === null ? "" : lit ? styles.lit : styles.dim);
  const watch = (i) => ({
    onPointerEnter: () => setActive(i),
    onPointerLeave: () => setActive(null),
    onFocus: () => setActive(i),
    onBlur: () => setActive(null),
  });

  return (
    <figure className={styles.mesh}>
      <figcaption className={`mono sm ${styles.title}`}>{mesh.title}</figcaption>
      <div className={styles.stage}>
        <svg className={styles.lines} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {edges.map(([a, b]) => (
            <line
              key={`${a}-${b}`}
              className={`${styles.edge} ${state(a === active || b === active)}`}
              x1={points[a].x}
              y1={points[a].y}
              x2={points[b].x}
              y2={points[b].y}
            />
          ))}
          {points.map((p, i) => (
            <g key={mesh.nodes[i]} className={state(i === active)}>
              <line className={styles.spoke} x1="50" y1="50" x2={p.x} y2={p.y} />
              <line className={styles.flow} x1="50" y1="50" x2={p.x} y2={p.y} style={{ animationDelay: `${i * -0.45}s` }} />
            </g>
          ))}
        </svg>
        <p className={styles.center}>{mesh.center}</p>
        <ul className={styles.nodes}>
          {points.map((p, i) => (
            <li key={mesh.nodes[i]} style={{ left: `${p.x}%`, top: `${p.y}%` }}>
              {routes ? (
                <Link href={href(routes[i])} className={`${styles.node} ${styles.link} ${state(near(i))}`} {...watch(i)}>
                  {mesh.nodes[i]}
                </Link>
              ) : (
                <span tabIndex={0} className={`${styles.node} ${state(near(i))}`} {...watch(i)}>
                  {mesh.nodes[i]}
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </figure>
  );
}

// node i of n on an ellipse, the first at the top, clockwise; in % of the stage, rounded so that the server
// and the browser write the same markup
function ring(i, n) {
  const a = -Math.PI / 2 + (i * 2 * Math.PI) / n;
  const round = (v) => Math.round(v * 100) / 100;
  return { x: round(50 + 36 * Math.cos(a)), y: round(50 + 42 * Math.sin(a)) };
}
