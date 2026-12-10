export const SOUTH_AFRICAN_SUBJECTS = {
  grades1To3: [
    "English",
    "Afrikaans",
    "Mathematics",
    "Life Skills",
  ],
  grades8To12: [
    "English",
    "Afrikaans",
    "Mathematics",
    "Physical Sciences",
    "Technical Mathematics",
    "Technical Sciences",
  ],
} as const;

export type SouthAfricanGradeBand =
  | "grades1To3"
  | "grades4To7"
  | "grades8To12";

export function getSouthAfricanGradeBand(
  gradeLevel: string,
): SouthAfricanGradeBand | null {
  const match = gradeLevel.trim().match(/^(?:grade\s*)?([1-9]|1[0-2])$/i);
  if (!match) return null;

  const grade = Number(match[1]);
  if (grade <= 3) return "grades1To3";
  if (grade <= 7) return "grades4To7";
  return "grades8To12";
}
