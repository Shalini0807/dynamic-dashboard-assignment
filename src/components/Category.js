import React, { useState } from 'react';
import Widget from './Widget';
import AddWidgetModal from './AddWidgetModal';
import './components.css';

const Category = ({ category }) => {
  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false); // Renamed for clarity

  return (
    <section className="category">
      <h2 className="category-header">{category.title}</h2>
      <div className="widgets-grid">
        {category.widgets.map((widget) => (
          <Widget key={widget.id} widget={widget} categoryId={category.id} />
        ))}
        {/* "+ Add Widget" button inside the category, triggers its own modal */}
        <div className="widget add-widget-placeholder" onClick={() => setIsCategoryModalOpen(true)}>
          + Add Widget
        </div>
      </div>
      {isCategoryModalOpen && (
        <AddWidgetModal
          categoryId={category.id} // Pass specific category ID
          onClose={() => setIsCategoryModalOpen(false)}
        />
      )}
    </section>
  );
};

export default Category;