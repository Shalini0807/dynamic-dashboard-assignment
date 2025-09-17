import React from 'react';
import { useSelector } from 'react-redux';
import Category from './Category';
import './components.css';

const Dashboard = () => {
  const sections = useSelector((state) => state.dashboard.sections);

  // ADD THIS CHECK: If sections is not an array, do not try to render.
  // This prevents the "cannot read properties of undefined (reading 'map')" error.
  if (!Array.isArray(sections)) {
    // You can return null or a loading indicator
    return <div>Loading dashboard data or there is a configuration error...</div>;
  }

  return (
    <div className="dashboard">
      {sections.map((section) => (
        <div key={section.id} className="dashboard-section">
          {section.title && <h1 className="section-title">{section.title}</h1>}
          {section.categories.map((category) => (
            <Category key={category.id} category={category} />
          ))}
        </div>
      ))}
    </div>
  );
};

export default Dashboard;