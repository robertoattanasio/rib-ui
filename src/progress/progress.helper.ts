export const progressPercent = ({ value, max }: { value: number; max: number }) => {
  if (!(max > 0) || Number.isNaN(value)) return "0%";

  return `${(Math.min(max, Math.max(0, value)) / max) * 100}%`;
};
