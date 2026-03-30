import React from 'react';

function MenuItem({ item }) {
  return (
    <div className={`card m-2 shadow-sm ${item.isSpicy ? 'border-danger' : ''}`} style={{ width: '18rem' }}>
      <div className="card-body">
        <h5 className="card-title">
          {item.name} {item.isSpicy ? '🔥' : '✅'}
        </h5>
        <p className="card-text text-muted">Price: Rs. {item.price}</p>
        {/* Conditional Styling: Agar spicy hai to red badge dikhao */}
        {item.isSpicy && <span className="badge bg-danger">Spicy Alert!</span>}
      </div>
    </div>
  );
}

export default MenuItem;