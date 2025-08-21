import type { ArchData, NodeType } from "../types";
import { ArrowLine } from "./ArrowLine";

const typeLabel: Record<NodeType, string> = {
  "web-server": "Web Server",
  "database": "Database",
  "api-gateway": "API Gateway",
  "cache": "Cache Server",
};

const typeColor: Record<NodeType, string> = {
  "web-server": "#377EF8",   // 파랑
  "database":   "#22C55E",   // 초록
  "api-gateway":"#8B5CF6",   // 보라
  "cache":      "#F97316",   // 주황
};

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div style={{
      background: "#fff",
      borderRadius: 16,
      boxShadow: "0 10px 24px rgba(0,0,0,.08)",
      padding: 16
    }}>
      <div style={{ fontWeight: 700, fontSize: 18, marginBottom: 12 }}>{title}</div>
      {children}
    </div>
  );
}

export default function RightSidebar({ data }: { data: ArchData }) {
  const nodeCount = data.nodes.length;
  const edgeCount = data.edges.length;

  // 데이터에 실제로 존재하는 타입만 표시
  const presentTypes = Array.from(new Set(data.nodes.map(n => n.type)));

  const row = { display: "flex", alignItems: "center", gap: 10, margin: "10px 0" };

  return (
    <aside style={{
      height: "100%",
      padding: 16,
      display: "flex",
      flexDirection: "column",
      gap: 16,
      overflowY: "auto",
      background: "transparent"
    }}>
      <Card title="Node Types">
        <div>
          {presentTypes.map((t) => (
            <div key={t} style={row}>
              <span style={{
                display: "inline-block",
                width: 28, height: 28,
                background: typeColor[t],
                borderRadius: 8,
                boxShadow: "0 6px 12px rgba(0,0,0,.15)"
              }} />
              <span style={{ fontSize: 15 }}>{typeLabel[t]}</span>
            </div>
          ))}
        </div>
      </Card>

      <Card title="Connection Types">
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <ArrowLine id="http" label="HTTP Request" length={120} />
          <ArrowLine id="query" label="Data Query" length={120} />
          <ArrowLine id="sync" label="Sync Operation" length={120} />
        </div>
      </Card>

      <Card title="Network Info">
        <div style={{ lineHeight: 1.8 }}>
          <div><b>Total Nodes:</b> {nodeCount}</div>
          <div><b>Connections:</b> {edgeCount}</div>
          <div><b>Data Source:</b> JSON Configuration</div>
        </div>
      </Card>
    </aside>
  );
}
