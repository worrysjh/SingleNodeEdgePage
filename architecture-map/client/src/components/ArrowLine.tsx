import React from "react";

// 화살표 선 컴포넌트
export function ArrowLine({
  length = 120,
  id,
  label,
  labelPosition = "right", // "left"도 가능
  strokeWidth = 3,
  style,
}: {
  length?: number;
  id: string;
  label?: string;
  labelPosition?: "left" | "right";
  strokeWidth?: number;
  style?: React.CSSProperties;
}) {
  // id(키)에 따라 색상 자동 결정
  const colorMap: Record<string, string> = {
    http: "#ef4444",
    query: "#3b82f6",
    sync: "#22c55e",
    cache: "#F97316",
    default: "#888"
  };
  const color = colorMap[id] || colorMap.default;
  const markerId = `arrow-${id}`;
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12, ...style }}>
      <svg width={length} height={16} style={{ overflow: "visible" }}>
        <defs>
          <marker
            id={markerId}
            viewBox="0 0 12 12"
            markerWidth={12}
            markerHeight={12}
            refX={10}
            refY={6}
            orient="auto-start-reverse"
            markerUnits="userSpaceOnUse"
          >
            <path d="M0,2 L12,6 L0,10 Z" fill={color} />
          </marker>
        </defs>
        <line
          x1={12}
          y1={8}
          x2={length - 12}
          y2={8}
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="butt"
          markerStart={`url(#${markerId})`}
          markerEnd={`url(#${markerId})`}
        />
      </svg>
      {label && labelPosition === "right" && <span>{label}</span>}
      {label && labelPosition === "left" && <span style={{ marginRight: 8 }}>{label}</span>}
    </div>
  );
}
