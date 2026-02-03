import React from 'react';
import './Layout.css';

export default function Layout({ children }) {
  return (
    <div className="layout">
      <header className="layout-header">
        <h1 className="layout-title">
          <span className="paw">🐾</span> 고양이 댄싱 <span className="paw">🐾</span>
        </h1>
      </header>
      <main className="layout-main">
        {children}
      </main>
    </div>
  );
}
