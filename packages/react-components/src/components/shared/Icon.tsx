import { tokens } from '../../theme/index.js';

const paths = {
  chevronDown: ['m4 6 4 4 4-4'],
  arrowUp: ['M8 13V3M3.75 7.25 8 3l4.25 4.25'],
  check: ['m3.75 8.25 2.9 2.9 5.6-6.3'],
  dash: ['M4 8h8'],
  dismiss: ['m4 4 8 8M12 4l-8 8'],
  info: ['M8 14.25a6.25 6.25 0 1 0 0-12.5 6.25 6.25 0 0 0 0 12.5Z', 'M8 7.25v4M8 4.75v.05'],
  error: ['M8 14.25a6.25 6.25 0 1 0 0-12.5 6.25 6.25 0 0 0 0 12.5Z', 'M8 4.75v4M8 11.2v.05'],
  success: [
    'M8 14.25a6.25 6.25 0 1 0 0-12.5 6.25 6.25 0 0 0 0 12.5Z',
    'm5.25 8.25 1.9 1.9 3.6-4.1',
  ],
  warning: ['M8 2.25 14.25 13.25H1.75Z', 'M8 6.5v3M8 11.3v.05'],
};

interface IconProps {
  name: keyof typeof paths;
  /** For small marks on a colored fill. */
  bold?: boolean;
}

/** Icons inside components. The line keeps its weight at every size. */
export const Icon = ({ name, bold }: IconProps) => (
  <svg
    width="1em"
    height="1em"
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    style={{ strokeWidth: bold ? tokens.strokeWidthThick : tokens.iconStrokeWidth }}
    aria-hidden
  >
    {paths[name].map((path) => (
      <path key={path} d={path} vectorEffect="non-scaling-stroke" />
    ))}
  </svg>
);
