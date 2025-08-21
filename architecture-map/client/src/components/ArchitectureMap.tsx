import React, { useMemo } from "react";
import ReactFlow, { Background, Controls, MiniMap, MarkerType } from "reactflow";
import "reactflow/dist/style.css";
import ServiceNode from "./ServiceNode";
import type { ArchData } from "../types";

const nodeTypes = { service: ServiceNode };

export default function ArchitectureMap({ data, height = 680}: { data: ArchData; height?: number }) {
  const nodes = useMemo(() => data.nodes.map(n => ({
    id: n.id,
    type: "service",
    position: n.position,
    data: n
  })), [data.nodes]);

  const colorMap: Record<string, string> = {
    http: "#ef4444",
    query: "#3b82f6",
    sync: "#22c55e",
    cache: "#F97316",
    default: "#888"
  };

  // 가장 가까운 Handle 계산 함수
  const getClosestHandles = (sourcePos: {x: number, y: number}, targetPos: {x: number, y: number}) => {
    const dx = targetPos.x - sourcePos.x;
    const dy = targetPos.y - sourcePos.y;
    
    let sourceHandle = "right";
    let targetHandle = "left-target";
    
    // 수평 거리가 수직 거리보다 큰 경우
    if (Math.abs(dx) > Math.abs(dy)) {
      if (dx > 0) {
        // target이 source 오른쪽에 있음
        sourceHandle = "right";
        targetHandle = "left-target";
      } else {
        // target이 source 왼쪽에 있음
        sourceHandle = "left";
        targetHandle = "right-target";
      }
    } else {
      // 수직 거리가 더 큰 경우
      if (dy > 0) {
        // target이 source 아래에 있음
        sourceHandle = "bottom";
        targetHandle = "top-target";
      } else {
        // target이 source 위에 있음
        sourceHandle = "top";
        targetHandle = "bottom-target";
      }
    }
    
    return { sourceHandle, targetHandle };
  };

  const edges = useMemo(() => {
    return data.edges.map((e, i) => {
      const sourceNode = data.nodes.find(n => n.id === e.source);
      const targetNode = data.nodes.find(n => n.id === e.target);
      
      let sourceHandle = "right";
      let targetHandle = "left-target";
      
      if (sourceNode && targetNode) {
        const handles = getClosestHandles(sourceNode.position, targetNode.position);
        sourceHandle = handles.sourceHandle;
        targetHandle = handles.targetHandle;
      }
      
      const kind = e.kind || "default";
      const color = colorMap[kind] || colorMap.default;
      
      const style: React.CSSProperties = { 
        strokeWidth: 3,
        stroke: color
      };
      
      return {
        id: e.id ?? `e-${i}`,
        source: e.source,
        target: e.target,
        sourceHandle,
        targetHandle,
        label: e.label,
        type: "default",
        animated: false,
        markerEnd: { 
          type: MarkerType.ArrowClosed,
          color: color
        },
        markerStart: { 
          type: MarkerType.ArrowClosed,
          color: color
        },
        style
      };
    });
  }, [data.edges, data.nodes]);

  return (
    <div style={{ width: "100%", height }}>
      <ReactFlow nodes={nodes} edges={edges} nodeTypes={nodeTypes} fitView>
        <Background gap={24} />
        <MiniMap />
        <Controls />
      </ReactFlow>
    </div>
  );
}
