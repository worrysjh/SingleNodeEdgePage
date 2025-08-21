export type NodeType = "web-server" | "database" | "api-gateway" | "cache";

export interface ArchNode {
  id: string;
  type: NodeType;
  label: string;
  ip?: string;
  protocol?: string;
  position: { x: number; y: number };
}

export interface ArchEdge {
  id?: string;
  source: string;
  target: string;
  kind?: "http" | "query" | "sync";
  label?: string;
}

export interface ArchData {
  nodes: ArchNode[];
  edges: ArchEdge[];
}
