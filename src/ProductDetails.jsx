import { useState } from 'react';
import './ProductDetails.css'; // Import the final CSS file

const ProductDetails = ({ onCalculate, onReset }) => {
  const [name, setName] = useState('');
  const [qty, setQty] = useState(0);
  const [price, setPrice] = useState(0);

  const calculate = () => {
    if (name && qty > 0 && price > 0) {
      onCalculate({ name, qty, price, total: qty * price });
    } else {
      alert("Please enter valid product details!");
    }
  };

  const reset = () => {
    setName('');
    setQty(0);
    setPrice(0);
    onReset();
  };

  return (
    <div className="product-form-card">
      <h2 className="form-title">Product Entry</h2>
      
      <div className="input-group">
        <label>Product Name</label>
        <input 
          type="text" 
          placeholder="e.g. Wireless Mouse"
          value={name} 
          onChange={(e) => setName(e.target.value)} 
        />
      </div>

      <div className="input-row">
        <div className="input-group">
          <label>Quantity</label>
          <input 
            type="number" 
            min="0"
            value={qty} 
            onChange={(e) => setQty(Number(e.target.value))} 
          />
        </div>

        <div className="input-group">
          <label>Unit Price ($)</label>
          <input 
            type="number" 
            min="0"
            step="0.01"
            value={price} 
            onChange={(e) => setPrice(Number(e.target.value))} 
          />
        </div>
      </div>

      <div className="button-group">
        <button className="btn-calculate" onClick={calculate}>
          Calculate Total
        </button>
        <button className="btn-reset" onClick={reset}>
          Reset Fields
        </button>
      </div>
    </div>
  );
};

export default ProductDetails;
