import React from "react";
import { Handle, Position } from "@xyflow/react";

const StartNode = ({ data }) => {
  return (
    <div className="w-40 bg-white rounded-xl p-4 border border-gray-200 shadow-lg relative flex justify-center items-center">
      <div className="font-bold text-gray-800 text-lg">
        {data.label}
      </div>
      <Handle type="source" position={Position.Bottom} className="!w-4 !h-4 !-bottom-2 !rounded-full !bg-gray-400" />
    </div>
  );
};

export default StartNode;