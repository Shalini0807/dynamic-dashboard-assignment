import React, { useState } from 'react';
import './App.css';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import AddWidgetModal from './components/AddWidgetModal';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="app-wrapper">
      <Header onAddWidgetClick={() => setIsModalOpen(true)} />
      <main className="main-content">
        <Dashboard />
      </main>

      {isModalOpen && (
        <AddWidgetModal
          globalModal={true}
          onClose={() => setIsModalOpen(false)}
        />
      )}
    </div>
  );
}

export default App;