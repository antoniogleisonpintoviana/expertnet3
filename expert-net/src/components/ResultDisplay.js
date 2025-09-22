import React from 'react';
import '../styles/App.css';

const ResultDisplay = ({ results, total, error }) => {
  if (error) {
    return (
      <div className="error-message">
        {error}
      </div>
    );
  }

  if (results.length === 0) {
    return (
      <div className="result-container">
        <h3>📋 Resumo do Orçamento</h3>
        <div className="result-items">
          <div className="empty-message">Nenhum serviço selecionado</div>
        </div>
        <div className="total-section">
          <span className="total-label">TOTAL:</span>
          <span className="total-value">R$ 0,00</span>
        </div>
      </div>
    );
  }

  return (
    <div className="result-container">
      <h3>📋 Resumo do Orçamento</h3>
      <div className="result-items">
        {results.map((item, index) => (
          <div key={index} className="result-item">
            <span className="service-name">{item.name}</span>
            <div className="item-details">
              <span className="item-quantity">{item.quantity} un.</span>
              <span className="service-value">R$ {item.value.toFixed(2)}</span>
            </div>
          </div>
        ))}
      </div>
      <div className="total-section">
        <span className="total-label">TOTAL:</span>
        <span className="total-value">R$ {total.toFixed(2)}</span>
      </div>
    </div>
  );
};

export default ResultDisplay;