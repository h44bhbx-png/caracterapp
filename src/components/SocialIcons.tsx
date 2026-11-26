import React from 'react';

interface IconProps {
  className?: string;
  monochrome?: boolean;
}

export const TelegramIcon: React.FC<IconProps> = ({ className = 'w-4 h-4', monochrome = false }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="11" fill={monochrome ? '#111827' : '#229ED9'} />
    <path
      d="M17.2 7.4L14.9 17.5C14.7 18.3 14.3 18.5 13.7 18.1L10.6 15.8L9.1 17.2C8.9 17.4 8.8 17.5 8.5 17.5L8.7 14.3L14.6 9C14.9 8.8 14.5 8.6 14.2 8.9L6.9 13.5L3.8 12.5C3.1 12.3 3.1 11.8 3.9 11.5L16.1 6.8C16.7 6.6 17.3 6.9 17.2 7.4Z"
      fill="#FFFFFF"
    />
  </svg>
);

export const InstagramIcon: React.FC<IconProps> = ({ className = 'w-4 h-4', monochrome = false }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <rect
      x="1.5"
      y="1.5"
      width="21"
      height="21"
      rx="6"
      fill={monochrome ? '#111827' : '#E1306C'}
    />
    <rect
      x="5.8"
      y="5.8"
      width="12.4"
      height="12.4"
      rx="3.6"
      stroke="#FFFFFF"
      strokeWidth="1.9"
    />
    <circle cx="12" cy="12" r="3" stroke="#FFFFFF" strokeWidth="1.9" />
    <circle cx="16" cy="8" r="1.1" fill="#FFFFFF" />
  </svg>
);

export const WhatsAppIcon: React.FC<IconProps> = ({ className = 'w-4 h-4', monochrome = false }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="11" fill={monochrome ? '#111827' : '#25D366'} />
    <path
      d="M12.02 5.4C8.48 5.4 5.6 8.25 5.6 11.76C5.6 12.97 5.94 14.13 6.58 15.13L5.94 17.85L8.75 17.12C9.73 17.68 10.85 18.01 12.02 18.01C15.56 18.01 18.44 15.16 18.44 11.65C18.44 8.25 15.56 5.4 12.02 5.4ZM15.5 14.37C15.35 14.79 14.66 15.15 14.27 15.22C13.94 15.28 13.52 15.32 12.04 14.71C10.17 13.94 8.96 12.03 8.87 11.91C8.78 11.79 8.12 10.91 8.12 10C8.12 9.09 8.59 8.65 8.76 8.46C8.92 8.28 9.12 8.23 9.25 8.23C9.37 8.23 9.5 8.23 9.61 8.24C9.72 8.25 9.88 8.2 10.04 8.58C10.2 8.97 10.58 9.89 10.63 9.99C10.68 10.09 10.71 10.21 10.64 10.34C10.57 10.47 10.54 10.55 10.44 10.67C10.34 10.79 10.23 10.93 10.14 11.02C10.04 11.12 9.94 11.23 10.05 11.42C10.16 11.61 10.55 12.24 11.12 12.75C11.86 13.41 12.48 13.62 12.67 13.71C12.86 13.81 12.97 13.79 13.09 13.66C13.21 13.53 13.59 13.08 13.73 12.88C13.86 12.69 14 12.72 14.18 12.79C14.37 12.86 15.29 13.31 15.48 13.41C15.67 13.51 15.8 13.56 15.84 13.64C15.89 13.72 15.89 14.09 15.5 14.37Z"
      fill="#FFFFFF"
    />
  </svg>
);
