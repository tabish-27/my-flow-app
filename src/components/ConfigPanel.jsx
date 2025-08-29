import React, { useState, useEffect } from "react";

const ConfigPanel = ({ node, onClose, onSave }) => {
  const [form, setForm] = useState(null);

  useEffect(() => {
    if (node) {
      setForm({ ...node.data });
    } else {
      setForm(null);
    }
  }, [node]);

  if (!node || !form) {
    return (
      <aside className="w-80 border-l border-gray-100 p-5 bg-white flex justify-center items-center text-gray-400">
        No node selected
      </aside>
    );
  }

  const handleSave = () => {
    onSave(node.id, form);
  };

  return (
    <aside className="w-80 border-l border-gray-100 p-5 bg-white text-gray-800">
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-semibold text-lg">{form.title || "Configure Node"}</h3>
        <button className="text-gray-400 hover:text-gray-600" onClick={onClose}>
          &times;
        </button>
      </div>

      <div className="flex flex-col gap-4">
        {node.type === "conditionNode" && (
          <>
            <label className="text-xs text-gray-500">Field</label>
            <input className="w-full p-2 rounded-md border border-gray-200" value={form.config.field} onChange={(e) => setForm({ ...form, config: { ...form.config, field: e.target.value } })} />
            
            <label className="text-xs text-gray-500">Operator</label>
            <select className="w-full p-2 rounded-md border border-gray-200" value={form.config.op} onChange={(e) => setForm({ ...form, config: { ...form.config, op: e.target.value } })}>
              <option value="==">==</option>
              <option value="!=">!=</option>
              <option value=">">&gt;</option>
              <option value="<">&lt;</option>
              <option value="contains">contains</option>
            </select>
            
            <label className="text-xs text-gray-500">Value</label>
            <input className="w-full p-2 rounded-md border border-gray-200" value={form.config.value} onChange={(e) => setForm({ ...form, config: { ...form.config, value: e.target.value } })} />
          </>
        )}

        {node.type === "emailNode" && (
          <>
            <label className="text-xs text-gray-500">To</label>
            <input className="w-full p-2 rounded-md border border-gray-200" value={form.config.to} onChange={(e) => setForm({ ...form, config: { ...form.config, to: e.target.value } })} />
            
            <label className="text-xs text-gray-500">Subject</label>
            <input className="w-full p-2 rounded-md border border-gray-200" value={form.config.subject} onChange={(e) => setForm({ ...form, config: { ...form.config, subject: e.target.value } })} />
            
            <label className="text-xs text-gray-500">Body</label>
            <textarea className="w-full p-2 rounded-md border border-gray-200 h-24" value={form.config.body} onChange={(e) => setForm({ ...form, config: { ...form.config, body: e.target.value } })} />
          </>
        )}

        {node.type === "userUpdateNode" && (
          <>
            <label className="text-xs text-gray-500">Field</label>
            <input className="w-full p-2 rounded-md border border-gray-200" value={form.config.field} onChange={(e) => setForm({ ...form, config: { ...form.config, field: e.target.value } })} />
            
            <label className="text-xs text-gray-500">New value</label>
            <input className="w-full p-2 rounded-md border border-gray-200" value={form.config.value} onChange={(e) => setForm({ ...form, config: { ...form.config, value: e.target.value } })} />
          </>
        )}
      </div>

      <div className="mt-4 flex justify-end">
        <button className="bg-blue-500 text-white px-4 py-2 rounded-lg shadow-sm font-semibold" onClick={handleSave}>Save</button>
      </div>
    </aside>
  );
};

export default ConfigPanel;