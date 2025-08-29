import React from "react";
import { Handle, Position } from "@xyflow/react";

const EmailNode = ({ data }) => {
  return (
    <div className="w-48 bg-white rounded-lg p-3 border border-gray-200 shadow-md relative group transition-transform duration-200 hover:-translate-y-1 hover:shadow-lg">
      <div className="absolute top-0 left-0 w-1 h-full bg-blue-500 rounded-l-lg" />
      <Handle type="target" position={Position.Top} className="!w-3 !h-3 !-top-1.5 !rounded-sm !bg-gray-400" />
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-blue-100 shadow-sm">
          <svg className="w-6 h-6 text-blue-600" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
        </div>
        <div className="flex flex-col">
          <div className="font-semibold text-gray-800 text-sm">{data.title || "Send Email"}</div>
          <div className="text-gray-500 text-xs mt-1">{data.config?.subject || "No subject"}</div>
        </div>
      </div>
      <Handle type="source" position={Position.Bottom} className="!w-3 !h-3 !-bottom-1.5 !rounded-sm !bg-gray-400" />
    </div>
  );
};

export default EmailNode;