import {
  Progress,
  ProgressLabel,
  ProgressValue,
} from "@/components/ui/progress";

export function ProgressBar({ value }: { value: number }) {
  return (
    <Progress value={value} className="w-full max-w-sm">
      <ProgressLabel>Download progress</ProgressLabel>
      <ProgressValue />
    </Progress>
  );
}
