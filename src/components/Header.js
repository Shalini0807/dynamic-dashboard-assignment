import React from 'react';
import './components.css';
import { Plus, MoreHorizontal, LayoutGrid, ChevronDown } from 'lucide-react';

const Header = ({ onAddWidgetClick }) => {
  return (
    <header className="header">
      <div className="header-left">
        <div className="breadcrumb">
          <span>Home</span> / <span>Dashboard V2</span>
        </div>
      </div>
      <div className="header-right">
        <div className="search-bar-wrapper">
          <input type="text" placeholder="Search anything..." className="search-bar" />
        </div>
        <button className="header-button icon-text-button" onClick={onAddWidgetClick}>
          <Plus size={16} /> Add Widget
        </button>
        <button className="header-button icon-button">
          <LayoutGrid size={16} />
        </button>
        <button className="header-button icon-button">
          <MoreHorizontal size={16} />
        </button>
        <button className="header-button dropdown-button">
          Last 2 days <ChevronDown size={16} />
        </button>
        <div className="header-divider"></div>
        <div className="profile-section">
          {/* Placeholders for profile icons */}
          <div className="profile-icon"></div>
          <div className="profile-icon"></div>
        </div>
      </div>
    </header>
  );
};

export default Header;