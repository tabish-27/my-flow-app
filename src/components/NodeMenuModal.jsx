import React from 'react';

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

export default NodeMenuModal;