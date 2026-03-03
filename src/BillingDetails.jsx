import React from 'react';
import './BillingDetails.css'; // Import the new CSS file

const BillingDetails = ({ data }) => {
  return (
    <div className="billing-card">
      <div className="billing-header">
        <h2>Order Summary</h2>
        <span className="status-badge">Calculated</span>
      </div>
      
      <div className="billing-body">
        <div className="billing-row">
          <span>Product Name</span>
          <strong>{data.name}</strong>
        </div>
        <div className="billing-row">
          <span>Quantity</span>
          <strong>{data.qty}</strong>
        </div>
        <div className="billing-row">
          <span>Unit Price</span>
          <strong>${data.price.toFixed(2)}</strong>
        </div>
        
        <div className="billing-divider"></div>
        
        <div className="billing-total">
          <span>Total Amount</span>
          <span className="total-amount">${data.total.toFixed(2)}</span>
        </div>
      </div>
      
      <div className="billing-footer">
        <p>Generated on {new Date().toLocaleDateString()}</p>
      </div>
    </div>
  );
};

export default BillingDetails;
