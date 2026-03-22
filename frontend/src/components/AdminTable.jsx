import React from 'react';

const AdminTable = ({ columns, data, actions }) => {
  return (
    <div className="luxury-table-container">
      <table className="luxury-table">
        <thead>
          <tr>
            {columns.map((col) => (
              <th key={col.key}>{col.label}</th>
            ))}
            {actions && <th>Actions</th>}
          </tr>
        </thead>
        <tbody>
          {data.map((item, index) => (
            <tr key={item._id || index}>
              {columns.map((col) => (
                <td key={col.key}>
                  {/* Handle special formatting like Badges or Currency */}
                  {col.type === 'badge' ? (
                    <span className={`badge ${item[col.key]}`}>{item[col.key]}</span>
                  ) : col.type === 'currency' ? (
                    `KSh ${item[col.key].toLocaleString()}`
                  ) : (
                    item[col.key]
                  )}
                </td>
              ))}
              {actions && (
                <td className="table-actions">
                  <button onClick={() => actions.onEdit(item)}>Edit</button>
                  <button className="delete" onClick={() => actions.onDelete(item._id)}>Delete</button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminTable;