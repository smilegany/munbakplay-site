import React from 'react';
import { NavLink } from 'react-router-dom';
import { NAV_ITEMS } from '@/constants';

const Navigation: React.FC = () => {
  return (
    <nav className="bg-white border-b border-neutral-gray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-center space-x-8">
          {NAV_ITEMS.map((item: any) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center space-x-2 py-4 px-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-primary-yellow border-b-2 border-primary-yellow'
                    : 'text-neutral-dark-gray hover:text-black hover:border-b-2 hover:border-neutral-gray'
                }`
              }
            >
              <span>{item.label}</span>
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navigation;