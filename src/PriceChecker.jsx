import { useState, useEffect } from 'react';
import ProductDetails from './ProductDetails';
import BillingDetails from './BillingDetails';
import './PriceChecker.css'; // Import the new CSS file

const PriceChecker = () => {
  const [billData, setBillData] = useState(null);
  const [showBill, setShowBill] = useState(false);

  useEffect(() => {
    document.title = 'Price Checker';
  }, []);

  const handleCalculate = (data) => {
    setBillData(data);
    setShowBill(true);
  };

  const handleReset = () => {
    setBillData(null);
    setShowBill(false);
  };

  return (
    <div className="price-checker-wrapper">
      <div className="price-checker-header">
        <h1>Price Checker Tool</h1>
        <p>Calculate your product costs instantly.</p>
      </div>
      
      <div className="price-checker-container">
        <div className="input-section">
          <ProductDetails onCalculate={handleCalculate} onReset={handleReset} />
        </div>
        
        <div className="output-section">
          {showBill ? (
            <BillingDetails data={billData} />
          ) : (
            <div className="placeholder-card">
              <div className="placeholder-icon">📊</div>
              <p>Enter details and click <strong>Calculate</strong> to view the summary.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PriceChecker;
