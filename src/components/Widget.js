import React from 'react';
import { useDispatch } from 'react-redux';
import { removeWidget } from '../store/dashboardSlice';
import { TrendingUp, X } from 'lucide-react'; // Import the X icon
import './components.css';

const Widget = ({ widget, categoryId }) => {
  const dispatch = useDispatch();

  const handleRemove = () => {
    dispatch(removeWidget({ categoryId, widgetId: widget.id }));
  };

  const renderContent = () => {
    switch (widget.type) {
      case 'chart-donut':
      case 'chart-donut-detailed':
        const colors = widget.type === 'chart-donut' 
          ? ['#367CFF', '#E0E0E0']
          : ['#E53935', '#FDD835', '#BDBDBD', '#43A047']; // Red, Yellow, Gray, Green
        
        const gradientString = widget.data.series.reduce((acc, item, index) => {
          const percentage = (item.value / widget.data.total) * 100;
          acc.totalPercentage += percentage;
          const startDeg = (acc.totalPercentage - percentage) * 3.6;
          const endDeg = acc.totalPercentage * 3.6;
          acc.str += `${colors[index]} ${startDeg}deg ${endDeg}deg, `;
          return acc;
        }, { str: '', totalPercentage: 0 });
        
        const finalGradient = `conic-gradient(${gradientString.str.slice(0, -2)})`;

        return (
          <div className="chart-container">
            <div className="chart-donut-wrapper">
              <div className="chart-donut" style={{ background: finalGradient }}>
                <div className="chart-donut-inner">
                  <span>{widget.data.total}</span>
                  Total
                </div>
              </div>
            </div>
            <ul className="chart-legend">
              {widget.data.series.map((item, index) => (
                <li key={item.name}>
                  <span className="legend-color-box" style={{ backgroundColor: colors[index] }}></span>
                  {item.name} ({item.value})
                </li>
              ))}
            </ul>
          </div>
        );

      case 'placeholder-chart':
        return (
          <div className="placeholder-chart-container">
            <div className="placeholder-chart-icon">
              <TrendingUp size={48} color="#E0E0E0" />
            </div>
            <p>No Graph data available!</p>
          </div>
        );

      case 'chart-stacked-bar':
        const totalBarValue = widget.data.series.reduce((sum, item) => sum + item.value, 0);
        const barColors = ['#E53935', '#FDD835', '#367CFF', '#43A047']; // Red, Yellow, Blue, Green

        return (
          <div className="stacked-bar-container">
            <p className="stacked-bar-total">{widget.data.totalValue} <span className="total-label">{widget.data.totalLabel}</span></p>
            <div className="stacked-bar">
              {widget.data.series.map((item, index) => {
                const percentage = totalBarValue > 0 ? (item.value / totalBarValue) * 100 : 0;
                if (percentage === 0) return null;
                return (
                  <div 
                    key={item.name} 
                    className="stacked-bar-segment" 
                    style={{ width: `${percentage}%`, backgroundColor: barColors[index] }}
                    title={`${item.name}: ${item.value}`}
                  ></div>
                );
              })}
            </div>
            <div className="stacked-bar-legend">
              {widget.data.series.map((item, index) => (
                 <div key={item.name} className="legend-item">
                   <span className="legend-color-box" style={{ backgroundColor: barColors[index] }}></span>
                   {item.name} ({item.value})
                 </div>
              ))}
            </div>
          </div>
        );

      case 'text':
        return <p className="custom-widget-text">{widget.content}</p>;

      default:
        return <p>{widget.content}</p>;
    }
  };


  return (
    <div className="widget">
      <button className="widget-remove-btn" onClick={handleRemove}>
        <X size={16} />
      </button>
      <h3 className="widget-title">{widget.name}</h3>
      {renderContent()}
    </div>
  );
};

export default Widget;