import React, { useState, useMemo, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setCategoryWidgets, createCustomWidget } from '../store/dashboardSlice';
import './components.css';

const AddWidgetModal = ({ categoryId, onClose, globalModal }) => {
  const dispatch = useDispatch();
  const { availableWidgets, sections } = useSelector((state) => state.dashboard);

  // Form State for creating a new widget
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [widgetName, setWidgetName] = useState('');
  const [widgetText, setWidgetText] = useState('');

  const allCategories = useMemo(() => sections.flatMap(sec => sec.categories), [sections]);
  const tabs = [
    { id: 'cspm', name: 'CSPM', categoryId: 'cspm_dashboard' },
    { id: 'cwpp', name: 'CWPP', categoryId: 'cwpp_dashboard' },
    { id: 'image', name: 'Image', categoryId: 'registry_scan' },
  ];
  const initialActiveTabId = globalModal ? tabs[0].id : tabs.find(tab => tab.categoryId === categoryId)?.id || tabs[0].id;
  const [activeTab, setActiveTab] = useState(initialActiveTabId);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedWidgets, setSelectedWidgets] = useState(() => {
    const initialSelection = {};
    allCategories.forEach(cat => { initialSelection[cat.id] = new Set(cat.widgets.map(w => w.id)); });
    return initialSelection;
  });

  useEffect(() => {
    const updatedSelection = {};
    allCategories.forEach(cat => { updatedSelection[cat.id] = new Set(cat.widgets.map(w => w.id)); });
    setSelectedWidgets(updatedSelection);
  }, [allCategories]);

  const currentTabCategoryId = useMemo(() => tabs.find(tab => tab.id === activeTab)?.categoryId, [activeTab, tabs]);

  const handleCreateWidget = () => {
    if (widgetName.trim() === '' || widgetText.trim() === '') {
      alert('Please provide a name and text for your widget.');
      return;
    }
    dispatch(createCustomWidget({
      categoryId: currentTabCategoryId,
      name: widgetName,
      content: widgetText,
    }));
    setWidgetName('');
    setWidgetText('');
    setShowCreateForm(false);
    onClose(); // Close the panel after creating
  };
  
  const handleCheckboxChange = (widgetId, targetCategoryId) => {
    setSelectedWidgets(prev => {
      const newSelection = { ...prev };
      if (!newSelection[targetCategoryId]) newSelection[targetCategoryId] = new Set();
      
      if (newSelection[targetCategoryId].has(widgetId)) {
        newSelection[targetCategoryId].delete(widgetId);
      } else {
        newSelection[targetCategoryId].add(widgetId);
      }
      return newSelection;
    });
  };

  const handleConfirm = () => {
    const targetCategoryIds = globalModal ? tabs.map(t => t.categoryId) : [categoryId];
    
    targetCategoryIds.forEach(catId => {
      const widgetIds = Array.from(selectedWidgets[catId] || []);
      dispatch(setCategoryWidgets({ categoryId: catId, widgetIds }));
    });

    onClose();
  };
  
  const filteredWidgets = useMemo(() => {
    return availableWidgets
      .filter(widget => widget.categoryId === currentTabCategoryId)
      .filter(widget => 
        widget.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
  }, [searchTerm, availableWidgets, currentTabCategoryId]);


  return (
    <div className="side-panel-overlay" onClick={onClose}>
      <div className="side-panel-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{showCreateForm ? 'Create a New Widget' : 'Personalize your dashboard'}</h2>
          <button className="modal-close-btn" onClick={onClose}>&times;</button>
        </div>

        {showCreateForm ? (
          <div className="create-widget-form">
            <label htmlFor="widgetName">Widget Name</label>
            <input
              id="widgetName"
              type="text"
              value={widgetName}
              onChange={(e) => setWidgetName(e.target.value)}
              placeholder="e.g., My Team Notes"
            />
            <label htmlFor="widgetText">Widget Text</label>
            <textarea
              id="widgetText"
              value={widgetText}
              onChange={(e) => setWidgetText(e.target.value)}
              placeholder="Enter any text or notes here..."
              rows="5"
            ></textarea>
            <div className="modal-footer">
              <button onClick={() => setShowCreateForm(false)}>Cancel</button>
              <button className="confirm-btn" onClick={handleCreateWidget}>Create and Add</button>
            </div>
          </div>
        ) : (
          <>
            <div className="modal-tabs">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  className={`modal-tab-button ${activeTab === tab.id ? 'active' : ''}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  {tab.name}
                </button>
              ))}
            </div>
            
            <button className="create-widget-btn" onClick={() => setShowCreateForm(true)}>
              + Create a custom text widget
            </button>
            
            <input
              type="text"
              placeholder="Search widgets..."
              className="modal-search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            
            <div className="widget-list">
              {filteredWidgets.map((widget) => (
                <div key={widget.id} className="widget-list-item">
                  <input
                    type="checkbox"
                    id={`modal-widget-${widget.id}`}
                    checked={selectedWidgets[currentTabCategoryId]?.has(widget.id) || false}
                    onChange={() => handleCheckboxChange(widget.id, currentTabCategoryId)}
                  />
                  <label htmlFor={`modal-widget-${widget.id}`}>{widget.name}</label>
                </div>
              ))}
            </div>

            <div className="modal-footer">
              <button onClick={onClose}>Cancel</button>
              <button className="confirm-btn" onClick={handleConfirm}>Confirm</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default AddWidgetModal;