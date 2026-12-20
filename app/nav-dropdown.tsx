'use client';

import Link from 'next/link';
import { useCallback, useEffect, useId, useRef, useState } from 'react';

export interface NavItem {
  href: string;
  label: string;
  target?: string;
  rel?: string;
}

export default function NavDropdown({ items }: { items: NavItem[] }) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const menuId = useId();

  const closeMenu = useCallback(() => {
    setIsOpen(false);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      const container = containerRef.current;
      if (!container || container.contains(event.target as Node)) return;
      setIsOpen(false);
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('click', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('click', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  return (
    <div ref={containerRef} className="nav-dropdown" data-open={isOpen}>
      <button
        type="button"
        className="nav-dropdown-trigger"
        aria-label="Toggle navigation menu"
        aria-expanded={isOpen}
        aria-controls={menuId}
        onClick={() => setIsOpen((open) => !open)}
      >
        <span>Menu</span>
        <svg
          className="nav-dropdown-chevron"
          viewBox="0 0 16 16"
          width="12"
          height="12"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M4 6l4 4 4-4" />
        </svg>
      </button>
      <div id={menuId} className="nav-dropdown-menu" aria-hidden={!isOpen} inert={!isOpen}>
        {items.map((item) => (
          <Link key={item.href} href={item.href} target={item.target} rel={item.rel} onClick={closeMenu}>
            {item.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
