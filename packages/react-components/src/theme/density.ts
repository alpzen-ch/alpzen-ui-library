// Comfortable is the default. Nothing that can be clicked gets smaller than 24px.
const comfortable = {
  controlHeightSmall: '24px',
  controlHeightMedium: '32px',
  controlHeightLarge: '40px',
  /** Space beside the text of a button or tab. */
  controlPaddingSmall: '8px',
  controlPaddingMedium: '12px',
  controlPaddingLarge: '16px',
  /** Space beside the value of a field. */
  fieldPaddingSmall: '8px',
  fieldPaddingMedium: '10px',
  fieldPaddingLarge: '12px',
  rowHeightSmall: '32px',
  rowHeightMedium: '44px',
  /** Space inside a card or dialog. */
  surfacePaddingSmall: '12px',
  surfacePaddingMedium: '20px',
  surfacePaddingLarge: '32px',
  /** Space between the parts of a card or dialog. */
  surfaceGapSmall: '8px',
  surfaceGapMedium: '12px',
  surfaceGapLarge: '16px',
};

export type Density = 'compact' | 'comfortable' | 'spacious';
export type DensityTokens = Record<keyof typeof comfortable, string>;

export const densityTokens: Record<Density, DensityTokens> = {
  compact: {
    controlHeightSmall: '24px',
    controlHeightMedium: '28px',
    controlHeightLarge: '36px',
    controlPaddingSmall: '6px',
    controlPaddingMedium: '10px',
    controlPaddingLarge: '14px',
    fieldPaddingSmall: '6px',
    fieldPaddingMedium: '8px',
    fieldPaddingLarge: '10px',
    rowHeightSmall: '28px',
    rowHeightMedium: '36px',
    surfacePaddingSmall: '8px',
    surfacePaddingMedium: '16px',
    surfacePaddingLarge: '24px',
    surfaceGapSmall: '6px',
    surfaceGapMedium: '8px',
    surfaceGapLarge: '12px',
  },
  comfortable,
  spacious: {
    controlHeightSmall: '28px',
    controlHeightMedium: '40px',
    controlHeightLarge: '48px',
    controlPaddingSmall: '10px',
    controlPaddingMedium: '16px',
    controlPaddingLarge: '20px',
    fieldPaddingSmall: '10px',
    fieldPaddingMedium: '12px',
    fieldPaddingLarge: '16px',
    rowHeightSmall: '40px',
    rowHeightMedium: '56px',
    surfacePaddingSmall: '16px',
    surfacePaddingMedium: '24px',
    surfacePaddingLarge: '40px',
    surfaceGapSmall: '12px',
    surfaceGapMedium: '16px',
    surfaceGapLarge: '20px',
  },
};
