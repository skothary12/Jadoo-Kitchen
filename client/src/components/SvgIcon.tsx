import { cn } from "@/lib/utils";

interface SvgIconProps {
  id: string;
  className?: string;
}

export default function SvgIcon({ id, className }: SvgIconProps) {
  return (
    <svg className={cn("inline-block", className)}>
      <use href={`#${id}`} />
    </svg>
  );
}
