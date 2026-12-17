import { DIGITS_COUNT } from "./extractCardNumber";

export const REQUIRED_STABLE_FRAMES = 2;

export interface ScanStability {
  previousCandidate: string;
  stableFrames: number;
}

export const createScanStability = (): ScanStability => ({
  previousCandidate: "",
  stableFrames: 0,
});

export const isCompleteCardNumber = (digits: string): boolean =>
  digits.length === DIGITS_COUNT;

export const updateScanStability = (
  state: ScanStability,
  candidate: string
): ScanStability => {
  if (state.previousCandidate === candidate) {
    return {
      previousCandidate: candidate,
      stableFrames: state.stableFrames + 1,
    };
  }

  return {
    previousCandidate: candidate,
    stableFrames: 1,
  };
};

export const isScanConfirmed = (state: ScanStability, isMobile: boolean): boolean =>
  isMobile || state.stableFrames >= REQUIRED_STABLE_FRAMES;
