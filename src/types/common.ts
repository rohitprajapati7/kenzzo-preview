/** Names of icons available to content. Resolved to components in `utils/icons.ts`. */
export type IconName =
  | 'dumbbell'
  | 'user-check'
  | 'flame'
  | 'biceps'
  | 'move'
  | 'heart-pulse'
  | 'users'
  | 'shield-check'
  | 'clock'
  | 'sparkles'
  | 'droplets'
  | 'lock'
  | 'parking'
  | 'apple'
  | 'trophy'
  | 'target'
  | 'activity'
  | 'calendar-check'
  | 'wifi'
  | 'bike';

/** A responsive image. `srcSet` lists width variants of the same picture. */
export interface ImageAsset {
  src: string;
  srcSet?: string;
  alt: string;
  width: number;
  height: number;
}

/** A content item may be flagged as sample data so the UI can label it honestly. */
export interface MaybeSample {
  isSample?: boolean;
}
