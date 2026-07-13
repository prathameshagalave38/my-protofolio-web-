import React from 'react';

/**
 * Reusable Global Page Container Component
 * Ensures uniform horizontal padding, maximum-width containment, and vertical spacing.
 */
export default function PageContainer({ 
  children, 
  id = '', 
  className = '', 
  as: Component = 'div',
  size = 'default' 
}) {
  const maxWidthClass = size === 'narrow' ? 'max-w-4xl' : 'max-w-7xl';

  return (
    <Component
      id={id}
      className={`w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-16 ${maxWidthClass} ${className}`}
    >
      {children}
    </Component>
  );
}
