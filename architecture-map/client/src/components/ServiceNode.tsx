import {memo} from "react";
import type {NodeProps} from "reactflow";
import { Handle, Position } from "reactflow";

const colorByType: Record<string, string> = {
    "web-server": "#377EF8",
    "database":  "#22C55E",
    "api-gateway": "#8B5CF6",
    "cache": "#F97316",
};

export default memo(function ServiceNode({ data}: NodeProps) {
    const bg = colorByType[data.type] || "#64748B";
    return (
        <div style={{ width: 260, borderRadius: 12, boxShadow: "0 8px 18px rgba(0,0,0,.15)", position: "relative" }}>
            {/* Right handles */}
            <Handle
                type="source"
                position={Position.Right}
                id="right"
                style={{ right: -8, top: "50%", opacity: 0 }}
            />
            <Handle
                type="target"
                position={Position.Right}
                id="right-target"
                style={{ right: -8, top: "50%", opacity: 0 }}
            />
            
            {/* Left handles */}
            <Handle
                type="source"
                position={Position.Left}
                id="left"
                style={{ left: -8, top: "50%", opacity: 0 }}
            />
            <Handle
                type="target"
                position={Position.Left}
                id="left-target"
                style={{ left: -8, top: "50%", opacity: 0 }}
            />
            
            {/* Bottom handles */}
            <Handle
                type="source"
                position={Position.Bottom}
                id="bottom"
                style={{ bottom: -8, left: "50%", opacity: 0 }}
            />
            <Handle
                type="target"
                position={Position.Bottom}
                id="bottom-target"
                style={{ bottom: -8, left: "50%", opacity: 0 }}
            />
            
            {/* Top handles */}
            <Handle
                type="source"
                position={Position.Top}
                id="top"
                style={{ top: -8, left: "50%", opacity: 0 }}
            />
            <Handle
                type="target"
                position={Position.Top}
                id="top-target"
                style={{ top: -8, left: "50%", opacity: 0 }}
            />
            
            <div style={{ padding: 12, color: "white", fontWeight: 600, background: bg, borderTopLeftRadius: 12, borderTopRightRadius: 12 }}>
                {data.label}
            </div>
            <div style={{ padding: 12, fontSize: 13, background: "white", borderBottomLeftRadius: 12, borderBottomRightRadius: 12 }}>
                {data.ip && <div style={{ marginBottom: 4 }}>IP: {data.ip}</div>}
                {data.protocol && <div>Protocol: {data.protocol}</div>}
            </div>
        </div>
    );
});