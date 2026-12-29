import type { ReactNode } from "react";

/** Content that slides open and closed. Grid rows animate to the real height in every browser, unlike <details>. */
export default function Fold({ id, open, children }: { id: string; open: boolean; children: ReactNode }) {
  return <div id={id} className={`fold ${open ? "is-open" : ""}`} inert={!open}><div>{children}</div></div>;
}
