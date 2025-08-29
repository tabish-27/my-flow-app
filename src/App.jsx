import React, { useCallback, useState, useRef, useEffect } from "react";
import {
  ReactFlow,
  ReactFlowProvider,
  addEdge,
  applyNodeChanges,
  applyEdgeChanges,
  Controls,
  Background,
  useReactFlow,
  Handle,
  Position
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import ELK from "elkjs/lib/elk.bundled.js";

const elk = new ELK();

const autoLayoutWithELK = async (nodes, edges) => {
  const width = 180;
  const height = 80;

  const elkGraph = {
    id: "root",
    layoutOptions: {
      "elk.algorithm": "layered",
      "elk.direction": "DOWN",
      "elk.layered.spacing.nodeNodeBetweenLayers": "50",
      "elk.layered.spacing.nodeNode": "30",
      "elk.layered.spacing.edgeNodeBetweenLayers": "30",
    },
    children: nodes.map((n) => ({
      id: n.id,
      width,
      height,
    })),
    edges: edges.map((e, i) => ({
      id: e.id || "edge-" + i,
      sources: [e.source],
      targets: [e.target],
    })),
  };

  try {
    const layout = await elk.layout(elkGraph);
    return layout.children.map((c) => ({
      id: c.id,
      x: Math.max(0, c.x || 0),
      y: Math.max(0, c.y || 0),
      width: c.width,
      height: c.height,
    }));
  } catch (err) {
    console.error("ELK layout failed:", err);
    return null;
  }
};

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

const ConditionNode = ({ data }) => {
  const summary = `${data.config?.field || "field"} ${data.config?.op || "=="} ${data.config?.value || ""}`;
  return (
    <div className="w-48 bg-white rounded-lg p-3 border border-gray-200 shadow-md relative group transition-transform duration-200 hover:-translate-y-1 hover:shadow-lg">
      <div className="absolute top-0 left-0 w-1 h-full bg-green-500 rounded-l-lg" />
      <Handle type="target" position={Position.Top} className="!w-3 !h-3 !-top-1.5 !rounded-sm !bg-gray-400" />
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-green-100 shadow-sm">
          <svg className="w-6 h-6 text-green-600" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>
        </div>
        <div className="flex flex-col">
          <div className="font-semibold text-gray-800 text-sm">{data.title || "Condition"}</div>
          <div className="text-gray-500 text-xs mt-1">{summary}</div>
        </div>
      </div>
      <Handle type="source" position={Position.Bottom} className="!w-3 !h-3 !-bottom-1.5 !rounded-sm !bg-gray-400" />
    </div>
  );
};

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

const Sidebar = () => {
  const onDragStart = (event, nodeType) => {
    event.dataTransfer.setData("application/reactflow", nodeType);
    event.dataTransfer.effectAllowed = "move";
  };

  return (
    <aside className="w-48 p-3 border-r border-gray-100 bg-white">
      <div className="mb-5">
        <div className="font-semibold text-gray-800 text-sm mb-2">Actions</div>
        <div 
          className="flex items-center justify-between p-2 rounded-lg bg-white border border-gray-200 shadow-sm cursor-grab mb-2 transition-shadow duration-200 hover:shadow-md" 
          onDragStart={(e) => onDragStart(e, "emailNode")} 
          draggable
        >
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-md flex items-center justify-center bg-blue-50 text-blue-500">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
            </div>
            <span className="text-gray-700 text-sm">Email</span>
          </div>
          <div className="text-gray-400">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="5" r="1"></circle><circle cx="12" cy="12" r="1"></circle><circle cx="12" cy="19" r="1"></circle><circle cx="5" cy="12" r="1"></circle><circle cx="19" cy="12" r="1"></circle><circle cx="5" cy="5" r="1"></circle><circle cx="19" cy="5" r="1"></circle><circle cx="5" cy="19" r="1"></circle><circle cx="19" cy="19" r="1"></circle></svg>
          </div>
        </div>
        <div 
          className="flex items-center justify-between p-2 rounded-lg bg-white border border-gray-200 shadow-sm cursor-grab mb-2 transition-shadow duration-200 hover:shadow-md" 
          onDragStart={(e) => onDragStart(e, "userUpdateNode")} 
          draggable
        >
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-md flex items-center justify-center bg-yellow-50 text-yellow-600">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
            </div>
            <span className="text-gray-700 text-sm">User Update</span>
          </div>
          <div className="text-gray-400">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="5" r="1"></circle><circle cx="12" cy="12" r="1"></circle><circle cx="12" cy="19" r="1"></circle><circle cx="5" cy="12" r="1"></circle><circle cx="19" cy="12" r="1"></circle><circle cx="5" cy="5" r="1"></circle><circle cx="19" cy="5" r="1"></circle><circle cx="5" cy="19" r="1"></circle><circle cx="19" cy="19" r="1"></circle></svg>
          </div>
        </div>
      </div>
      <div className="mb-5">
        <div className="font-semibold text-gray-800 text-sm mb-2">Logic</div>
        <div 
          className="flex items-center justify-between p-2 rounded-lg bg-white border border-gray-200 shadow-sm cursor-grab mb-2 transition-shadow duration-200 hover:shadow-md" 
          onDragStart={(e) => onDragStart(e, "conditionNode")} 
          draggable
        >
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-md flex items-center justify-center bg-green-50 text-green-600">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>
            </div>
            <span className="text-gray-700 text-sm">Conditional split</span>
          </div>
          <div className="text-gray-400">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="5" r="1"></circle><circle cx="12" cy="12" r="1"></circle><circle cx="12" cy="19" r="1"></circle><circle cx="5" cy="12" r="1"></circle><circle cx="19" cy="12" r="1"></circle><circle cx="5" cy="5" r="1"></circle><circle cx="19" cy="5" r="1"></circle><circle cx="5" cy="19" r="1"></circle><circle cx="19" cy="19" r="1"></circle></svg>
          </div>
        </div>
      </div>
    </aside>
  );
};

const ConfigPanel = ({ node, onClose, onSave }) => {
  const [form, setForm] = useState(null);

  useEffect(() => {
    if (node) {
      setForm({ ...node.data });
    } else {
      setForm(null);
    }
  }, [node]);

  const handleSave = () => {
    onSave(node.id, form);
  };

  if (!node || !form) {
    return (
      <aside className="w-80 border-l border-gray-100 p-5 bg-white flex justify-center items-center text-gray-400">
        No node selected
      </aside>
    );
  }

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

const NodeMenuModal = ({ onClose, onSelect, style }) => {
  const nodeTypes = [
    { type: 'emailNode', label: 'Email', icon: '📧', section: 'Actions' },
    { type: 'conditionNode', label: 'Condition', icon: '⚙️', section: 'Logic' },
    { type: 'userUpdateNode', label: 'User Updates', icon: '👤', section: 'Actions' },
  ];

  const sections = {
    Actions: nodeTypes.filter(n => n.section === 'Actions'),
    Logic: nodeTypes.filter(n => n.section === 'Logic')
  };

  return (
    <div className="absolute top-0 left-0 w-full h-full bg-black bg-opacity-10 z-10 flex justify-center items-center" onClick={onClose}>
      <div className="bg-white rounded-lg shadow-xl p-4 w-64" style={style} onClick={e => e.stopPropagation()}>
        <div className="flex justify-between items-center mb-3">
          <span className="font-semibold text-gray-800">Actions</span>
          <button className="text-gray-400 hover:text-gray-600" onClick={onClose}>&times;</button>
        </div>
        {Object.keys(sections).map(section => (
          <div key={section} className="mb-3">
            <span className="font-semibold text-gray-600 text-sm mb-2 block">{section}</span>
            {sections[section].map(node => (
              <div key={node.type} className="flex items-center p-2 rounded-lg cursor-pointer hover:bg-gray-100" onClick={() => onSelect(node.type)}>
                <div className="w-8 h-8 rounded-md flex items-center justify-center bg-gray-100 mr-2">
                  {node.icon}
                </div>
                <div className="text-gray-700">{node.label}</div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

const FlowWrapper = () => {
    const reactFlowWrapper = useRef(null);
    const { project } = useReactFlow();
  
    const [nodes, setNodes] = useState([
      {
        id: "start-node",
        type: "startNode",
        position: { x: 250, y: 50 },
        data: { label: "Start" },
      },
    ]);
    const [edges, setEdges] = useState([]);
    const [selectedNode, setSelectedNode] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalPosition, setModalPosition] = useState({ x: 0, y: 0 });
    const [connectFrom, setConnectFrom] = useState(null);
  
    const onNodesChange = useCallback(
      (changes) => setNodes((nds) => applyNodeChanges(changes, nds)),
      []
    );
    const onEdgesChange = useCallback(
      (changes) => setEdges((eds) => applyEdgeChanges(changes, eds)),
      []
    );
    const onConnect = useCallback(
      (connection) =>
        setEdges((eds) =>
          addEdge(
            { ...connection, animated: true, style: { stroke: "#888" } },
            eds
          )
        ),
      []
    );
    const onNodeClick = useCallback((event, node) => {
      setSelectedNode(node);
    }, []);
  
    const onDrop = useCallback(
      (event) => {
        event.preventDefault();
        const reactFlowBounds = reactFlowWrapper.current.getBoundingClientRect();
        const type = event.dataTransfer.getData("application/reactflow");
        if (!type) return;
  
        const position = project({
          x: event.clientX - reactFlowBounds.left,
          y: event.clientY - reactFlowBounds.top,
        });
  
        const newNode = {
          id: getId(type + "-"),
          type,
          position,
          data: {
            title:
              type === "conditionNode"
                ? "Condition"
                : type === "emailNode"
                ? "Send Email"
                : "User Update",
            config: {},
          },
        };
  
        setNodes((nds) => nds.concat(newNode));
      },
      [setNodes, project]
    );
  
    const onAddNode = useCallback(
      (event, fromNodeId) => {
        event.preventDefault();
        setModalPosition({ x: event.clientX, y: event.clientY });
        setIsModalOpen(true);
        setConnectFrom(fromNodeId);
      },
      []
    );
  
    const onSelectNodeType = useCallback(
      (type) => {
        const newNode = {
          id: getId(type + "-"),
          type,
          position: project({
            x: modalPosition.x,
            y: modalPosition.y,
          }),
          data: {
            title:
              type === "conditionNode"
                ? "Condition"
                : type === "emailNode"
                ? "Send Email"
                : "User Update",
            config: {},
          },
        };
        setNodes((nds) => nds.concat(newNode));
  
        if (connectFrom) {
          setEdges((eds) =>
            eds.concat({
              id: `e-${connectFrom}-${newNode.id}`,
              source: connectFrom,
              target: newNode.id,
            })
          );
        }
        setIsModalOpen(false);
      },
      [nodes, setNodes, edges, setEdges, modalPosition, connectFrom, project]
    );
      
    const exportFlow = useCallback(() => {
      const flow = { nodes, edges };
      const text = JSON.stringify(flow, null, 2);
      console.log("Exported flow:", flow);
      const blob = new Blob([text], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "flow.json";
      a.click();
      URL.revokeObjectURL(url);
    }, [nodes, edges]);
  
    const runDemo = useCallback(() => {
      const incoming = new Map();
      edges.forEach((e) => incoming.set(e.target, (incoming.get(e.target) || 0) + 1));
      const startNodes = nodes.filter((n) => !incoming.has(n.id));
      const log = [];
      const visited = new Set();
      const queue = [...startNodes];
      while (queue.length) {
        const n = queue.shift();
        if (!n) continue;
        log.push({ id: n.id, type: n.type, data: n.data });
        visited.add(n.id);
        edges.forEach((e) => {
          if (e.source === n.id && !visited.has(e.target)) queue.push(nodes.find((x) => x.id === e.target));
        });
      }
      console.log("Run demo log:", log);
      alert("Run demo: check console for execution log.");
    }, [nodes, edges]);
  
    const autoLayout = useCallback(async () => {
      try {
        const result = await autoLayoutWithELK(nodes, edges);
        if (!result) return;
        setNodes((nds) =>
          nds.map((n) => {
            const layoutNode = result.find((r) => r.id === n.id);
            if (!layoutNode) return n;
            return {
              ...n,
              position: {
                x: layoutNode.x,
                y: layoutNode.y,
              },
            };
          })
        );
      } catch (err) {
        console.error("ELK layout error:", err);
      }
    }, [nodes, edges]);

    const nodeTypes = {
        emailNode: EmailNode,
        conditionNode: ConditionNode,
        userUpdateNode: UserUpdateNode,
        startNode: StartNode,
      };

      let id = 1;
      const getId = (prefix = "") => `${prefix}${id++}`;
  
    return (
      <div className="flex flex-col h-screen bg-slate-50">
        <div className="flex gap-2 p-2">
          <button className="bg-white border border-gray-200 px-3 py-1 rounded-md shadow-sm" onClick={exportFlow}>Export JSON</button>
          <button className="bg-white border border-gray-200 px-3 py-1 rounded-md shadow-sm" onClick={runDemo}>Run Demo</button>
          <button className="bg-white border border-gray-200 px-3 py-1 rounded-md shadow-sm" onClick={autoLayout}>Auto Layout</button>
        </div>
  
        <div className="flex flex-1 min-h-0">
          <Sidebar />
          <div className="flex-1 min-h-0 relative" ref={reactFlowWrapper}>
            <ReactFlow
              nodes={nodes}
              edges={edges}
              onNodesChange={onNodesChange}
              onEdgesChange={onEdgesChange}
              onConnect={onConnect}
              nodeTypes={nodeTypes}
              onNodeClick={onNodeClick}
              fitView
            >
              <Controls />
              <Background variant="dots" gap={20} size={1} color="#e0e0e0" />
              {nodes.map(node => (
                <div key={node.id}
                  style={{
                    position: 'absolute',
                    transform: `translate(${node.position.x}px, ${node.position.y + 110}px)`,
                    left: '50%',
                    marginLeft: -15, 
                    top: 0,
                    zIndex: 1,
                    cursor: 'pointer',
                  }}
                  onClick={(e) => onAddNode(e, node.id)}
                >
                  <div className="bg-white border border-gray-200 rounded-full w-8 h-8 flex items-center justify-center text-xl text-blue-500 shadow-sm transition-transform duration-200 hover:scale-110">+</div>
                </div>
              ))}
            </ReactFlow>
          </div>
  
          <ConfigPanel
            node={selectedNode}
            onClose={() => setSelectedNode(null)}
            onSave={(nodeId, newData) => setNodes((nds) =>
              nds.map((n) => (n.id === nodeId ? { ...n, data: { ...n.data, ...newData } } : n)))}
          />
          {isModalOpen && <NodeMenuModal onClose={() => setIsModalOpen(false)} onSelect={onSelectNodeType} style={{ top: modalPosition.y, left: modalPosition.x }} />}
        </div>
      </div>
    );
  };
  
  export default function App() {
    return (
      <ReactFlowProvider>
        <FlowWrapper />
      </ReactFlowProvider>
    );
  }
