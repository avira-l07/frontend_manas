import React from 'react';
import './SectionSystem.css';

interface EditableSectionProps {
  id?: string;
  rgbColor?: string;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}

export const EditableSection: React.FC<EditableSectionProps> = ({
  id,
  rgbColor = '255, 255, 255',
  className = '',
  style = {},
  children,
}) => {
  const mergedStyle: React.CSSProperties = {
    '--section-rgb': rgbColor,
    ...style,
  } as React.CSSProperties;

  return (
    <section
      id={id}
      className={`editable-section-wrapper ${className}`}
      style={mergedStyle}
    >
      {children}
    </section>
  );
};
