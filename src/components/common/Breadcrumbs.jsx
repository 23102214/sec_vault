import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

export function Breadcrumbs() {
  const location = useLocation();
  const pathnames = location.pathname.split('/').filter((x) => x && x !== 'app');

  return (
    <nav className="flex items-center space-x-2 text-xs font-medium text-slate-500 dark:text-slate-400 mb-5 overflow-x-auto py-1">
      <Link to="/app/dashboard" className="flex items-center gap-1 hover:text-[#0A5BD3] dark:hover:text-blue-400 transition-colors">
        <Home className="w-3.5 h-3.5" />
        <span>Vault</span>
      </Link>
      {pathnames.map((value, index) => {
        const to = `/app/${pathnames.slice(0, index + 1).join('/')}`;
        const isLast = index === pathnames.length - 1;
        const formatted = value.charAt(0).toUpperCase() + value.slice(1);

        return (
          <React.Fragment key={to}>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400 dark:text-slate-600 flex-shrink-0" />
            {isLast ? (
              <span className="text-slate-900 dark:text-slate-100 font-semibold">{formatted}</span>
            ) : (
              <Link to={to} className="hover:text-[#0A5BD3] dark:hover:text-blue-400 transition-colors capitalize">
                {formatted}
              </Link>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
}
