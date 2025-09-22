import React, { useState } from 'react';
import Header from './components/Header';
import ServiceCard from './components/ServiceCard';
import ResultDisplay from './components/ResultDisplay';
import { servicesData } from './servicesData';
import './styles/App.css';

function App() {
  const [quantities, setQuantities] = useState({});
  const [error, setError] = useState('');
  const [results, setResults] = useState([]);
  const [total, setTotal] = useState(0);

  const handleQuantityChange = (serviceId, value) => {
    setQuantities(prev => ({
      ...prev,
      [serviceId]: value === '' ? '' : Math.max(0, parseInt(value) || 0)
    }));
    setError('');
  };

  const calculateTotal = () => {
    const calculatedResults = [];
    let calculatedTotal = 0;

    servicesData.forEach(service => {
      const quantity = quantities[service.id] || 0;
      if (quantity > 0) {
        const value = quantity * service.price;
        calculatedResults.push({
          name: service.name,
          quantity: quantity,
          value: value
        });
        calculatedTotal += value;
      }
    });

    if (calculatedResults.length === 0) {
      setError('⚠️ Selecione pelo menos um serviço para calcular.');
      return { results: [], total: 0 };
    }

    setError('');
    return { results: calculatedResults, total: calculatedTotal };
  };

  const handleCalculate = () => {
    const { results: calculatedResults, total: calculatedTotal } = calculateTotal();
    
    // Atualizar os estados de resultados
    setResults(calculatedResults);
    setTotal(calculatedTotal);
    
    if (calculatedResults.length > 0) {
      // Scroll para o resultado
      setTimeout(() => {
        const resultElement = document.querySelector('.result-container');
        if (resultElement) {
          resultElement.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      }, 100);
    }
  };

  return (
    <div className="container">
      <Header />
      
      <div className="services-grid">
        {servicesData.map(service => (
          <ServiceCard
            key={service.id}
            service={service}
            quantity={quantities[service.id] || ''}
            onQuantityChange={handleQuantityChange}
          />
        ))}
      </div>

      <div className="calculation-section">
        <button className="btn-calculate" onClick={handleCalculate}>
          🧮 Calcular Total
        </button>
        
        <ResultDisplay 
          results={results} 
          total={total} 
          error={error} 
        />
      </div>
    </div>
  );
}

export default App;