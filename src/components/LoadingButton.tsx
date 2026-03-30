import React from 'react';

interface LoadingButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  loading?: boolean;
  spinnerColor?: string;
  children: React.ReactNode;
}

const LoadingButton: React.FC<LoadingButtonProps> = ({
  loading = false,
  spinnerColor = '#00e5ff',
  children,
  disabled,
  ...props
}) => (
  <button
    disabled={loading || disabled}
    {...props}
    className={
      (props.className || '') +
      ' flex items-center justify-center gap-2 transition-all duration-150 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed'
    }
  >
    {loading && (
      <svg className="animate-spin" width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="10" stroke={spinnerColor} strokeWidth="4" strokeDasharray="60" strokeDashoffset="20" />
      </svg>
    )}
    {children}
  </button>
);

export default LoadingButton;
