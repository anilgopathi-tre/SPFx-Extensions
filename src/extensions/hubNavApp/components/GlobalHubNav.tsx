// components/GlobalHubNav.tsx
import * as React from 'react';

import { NavNode } from '../helpers/NavApi';

interface GlobalHubNavProps {
  nodes: NavNode[];
  currentUrl: string;
}

// Normalize URLs for comparison
const normalizeUrl = (url: string): string => {
  try {
    const urlObj = new URL(url);
    url = urlObj.origin + urlObj.pathname;
    return (url || '').replace(/\/$/, '').toLowerCase();
  } catch {
    // Not a full URL, use as is
    return '';
  } 
  
}
const getSiteRoot = (path: string): string => {
  const parts = path.split('/');
  return parts.length > 2 ? `/${parts[1]}/${parts[2]}` : path;
};

export const GlobalHubNavigation: React.FC<GlobalHubNavProps> = ({ nodes, currentUrl }) => {
  const currentRoot = React.useMemo(
    () => getSiteRoot(normalizeUrl(currentUrl)),
    [currentUrl]
  );

  const isCurrent = (url: string) =>
    getSiteRoot(normalizeUrl(url)) === currentRoot;

  return (
    <nav className="ghn">
      <ul className="ghn__list">
        {nodes.map(n => (
          <li key={n.Id} className="ghn__item">
            <a
              href={n.Url}
              className={`ghn__link ${isCurrent(n.Url) ? 'ghn__link--current' : ''}`}
            >
              {n.Title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
};