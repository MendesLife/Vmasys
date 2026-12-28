import React from 'react';

interface RollingTextProps {
  text: string;
}

export const RollingText: React.FC<RollingTextProps> = ({ text }) => {
  return (
    <span className="rolling-text">
      <span className="rolling-text-inner">
        <span>{text}</span>
        <span aria-hidden="true">{text}</span>
      </span>
    </span>
  );
};

export const VmasysLogo: React.FC<{ height?: number; white?: boolean }> = ({
  height = 20,
  white = false,
}) => {
  return (
    <img
      src="/assets/brand/vmasys-logo.svg"
      alt="VMASYS"
      style={{
        height: `${height}px`,
        width: 'auto',
        display: 'block',
        filter: white ? 'brightness(0) invert(1)' : undefined,
      }}
    />
  );
};
