import React from "react";
import { Handle, Position } from "@xyflow/react";

const UserUpdateNode = ({ data }) => {
  const summary = `${data.config?.field || "field"} = ${data.config?.value || ""}`;
  return (
    <div className="w-48 bg-white rounded-lg p-3 border border-gray-200 shadow-md relative group transition-transform duration-200 hover:-translate-y-1 hover:shadow-lg">
      <div className="absolute top-0 left-0 w-1 h-full bg-yellow-500 rounded-l-lg" />
      <Handle type="target" position={Position.Top} className="!w-3 !h-3 !-top-1.5 !rounded-sm !bg-gray-400" />
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-yellow-100 shadow-sm">
          <svg className="w-6 h-6 text-yellow-600" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
        </div>
        <div className="flex flex-col">
          <div className="font-semibold text-gray-800 text-sm">{data.title || "User Update"}</div>
          <div className="text-gray-500 text-xs mt-1">{summary}</div>
        </div>
      </div>
      <Handle type="source" position={Position.Bottom} className="!w-3 !h-3 !-bottom-1.5 !rounded-sm !bg-gray-400" />
    </div>
  );
};

export default UserUpdateNode;