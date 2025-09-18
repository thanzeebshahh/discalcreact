import React, { useState } from 'react';

function DiscountCalculator() {
  const [price, setPrice] = useState('');
  const [discount, setDiscount] = useState('');
  const [finalPrice, setFinalPrice] = useState(null);

  const calculateDiscount = () => {
    const priceNum = parseFloat(price);
    const discountNum = parseFloat(discount);

    if (isNaN(priceNum) || isNaN(discountNum)) {
      alert('Please enter valid numbers');
      return;
    }

    const result = priceNum - (priceNum * discountNum) / 100;
    setFinalPrice(result.toFixed(2));
  };

  const resetFields = () => {
    setPrice('');
    setDiscount('');
    setFinalPrice(null);
  };

  return (
    <div className="calculator-container">
      <div>
        <label>Original Price: </label>
        <input
          type="number"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          placeholder="Enter price"
        />
      </div>

      <div>
        <label>Discount %: </label>
        <input
          type="number"
          value={discount}
          onChange={(e) => setDiscount(e.target.value)}
          placeholder="Enter discount"
        />
      </div>

      <div>
        <button onClick={calculateDiscount}>Calculate</button>
        <button onClick={resetFields}>Reset</button>
      </div>

      {finalPrice !== null && <h2>Final Price: {finalPrice}</h2>}
    </div>
  );
}

export default DiscountCalculator;
