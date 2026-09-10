import React from 'react';

interface ScrollRevealProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
  animation?: 'up' | 'down' | 'left' | 'right' | 'zoom' | 'fade';
  delay?: number; // in ms
  duration?: number; // in ms
  className?: string;
  as?: React.ElementType;
}

export default function ScrollReveal({
  children,
  animation = 'up',
  delay,
  duration,
  className = '',
  as: Component = 'div',
  style,
  ...rest
}: ScrollRevealProps) {
  const dynamicStyle: React.CSSProperties = {
    ...style,
    ...(delay !== undefined ? { '--reveal-delay': `${delay}ms` } as React.CSSProperties : {}),
    ...(duration !== undefined ? { '--reveal-duration': `${duration}ms` } as React.CSSProperties : {}),
  };

  return (
    <Component
      data-reveal={animation}
      style={dynamicStyle}
      className={className}
      {...rest}
    >
      {children}
    </Component>
  );
}
