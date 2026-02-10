import React from 'react';

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  children: React.ReactNode;
};

export function Button({ children, className = '', ...rest }: ButtonProps) {
  return (
    <button className={`inline-block ${className}`} {...rest}>
      {children}
    </button>
  );
}

export default Button;
