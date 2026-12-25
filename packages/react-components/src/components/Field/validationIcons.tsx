const paths = {
  error: 'M8 4.75v4M8 11.2v.05',
  warning: 'M8 4.75v4M8 11.2v.05',
  success: 'm5.25 8.25 1.9 1.9 3.6-4.1',
};

export const ValidationIcon = ({ state }: { state: keyof typeof paths }) => (
  <svg
    width="1em"
    height="1em"
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
  >
    <circle cx="8" cy="8" r="6.25" />
    <path d={paths[state]} />
  </svg>
);
