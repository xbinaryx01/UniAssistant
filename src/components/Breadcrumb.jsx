import React from 'react';
import { ChevronRight } from 'lucide-react';

export default function Breadcrumb({ items, onNavigate }) {
  return (
    <nav className="breadcrumb no-print" aria-label="Breadcrumb">
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <React.Fragment key={item.label + idx}>
            {idx > 0 && <ChevronRight size={13} style={{ opacity: 0.45 }} />}
            {isLast || !item.to ? (
              <span className="breadcrumb-current">{item.label}</span>
            ) : (
              <a
                href={`#${item.to}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.to);
                }}
              >
                {item.label}
              </a>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
}
