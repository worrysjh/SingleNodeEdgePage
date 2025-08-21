import { useEffect, useState } from "react";
import ArchitectureMap from "./components/ArchitectureMap";
import RightSidebar from "./components/RightSidebar";
import type { ArchData } from "./types";

export default function App() {
  const [data, setData] = useState<ArchData | null>(null);
  const [err, setErr] = useState<string | null>(null);

    useEffect(() => {
    fetch(`http://localhost:4000/api/graph`)
      .then(r => r.json())
      .then(data => {
        console.log("Loaded data:", data);
        setData(data);
      })
      .catch(e => setErr(String(e)));
  }, []);

  if (err)  return <div style={{ padding: 24, color: "crimson" }}>Load failed: {err}</div>;
  if (!data) return <div style={{ padding: 24 }}>Loading…</div>;

  return (
    <div
      style={{
        height: "100vh",
        width: "100vw",
        display: "grid",
        gridTemplateColumns: "1fr 360px",   // ← 오른쪽 폭(원하면 조절)
        gap: 16,
        padding: 16,
        background: "#f7f7fb"
      }}
    >
      {/* 왼쪽: 다이어그램 캔버스 */}
      <div style={{ minWidth: 0, borderRadius: 12, overflow: "hidden", background: "#fff" }}>
        <div style={{ padding: "12px 16px", fontWeight: 800, fontSize: 20 }}>System Architecture</div>
        <div style={{ height: "calc(100% - 52px)" }}>
          <ArchitectureMap data={data} />
        </div>
      </div>

      {/* 오른쪽: 사이드바 */}
      <RightSidebar data={data} />
    </div>
  );
}
