import React from 'react';

export default function Container({ as: Component = 'div', className = '', children, ...props }) {
  return (
    <Component className={`container-page ${className}`} {...props}>
      {children}
    </Component>
  );
}
