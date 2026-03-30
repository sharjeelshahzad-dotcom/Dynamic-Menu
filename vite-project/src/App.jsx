import React, { useState } from 'react';
import MenuItem from './MenuItem';

function App() {
  // 1. Data ka Array
  const menuData = [
    { id: 1, name: "Chicken Biryani", price: 500, isSpicy: true },
    { id: 2, name: "Sada Biryani", price: 300, isSpicy: false },
    { id: 3, name: "Beef Biryani", price: 600, isSpicy: true },
    { id: 4, name: "Raita & Salad", price: 100, isSpicy: false },
  ];

  // 2. State: Pura menu dikhana hai ya sirf non-spicy?
  const [showOnlyNonSpicy, setShowOnlyNonSpicy] = useState(false);

  // 3. Logic: Data filter karna
  const itemsToDisplay = showOnlyNonSpicy 
    ? menuData.filter(item => item.isSpicy === false) 
    : menuData;

  return (
    <div className="container mt-5 text-center">
      <h1 className="mb-4 text-dark">Foodpanda: Lahori Biryani Joint </h1>

      {/* Filter Button */} 
      <button 
        className={`btn mb-4 ${showOnlyNonSpicy ? 'btn-outline-primary' : 'btn-outline-primary'}`}
        onClick={() => setShowOnlyNonSpicy(!showOnlyNonSpicy)}
      >
        {showOnlyNonSpicy ? "Show All Menu" : "Show Non-Spicy Only"}
      </button>

      <div className="d-flex flex-wrap justify-content-center">
        {/* 4. .map() ka use: Key dena zaroori hai! */}
        {itemsToDisplay.map((food) => (
          <MenuItem key={food.id} item={food} />
        ))}
      </div>
    </div>
  );
}

export default App;