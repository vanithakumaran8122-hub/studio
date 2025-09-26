import { cn } from "@/lib/utils";
import { AlertTriangle, CheckCircle2, TrendingDown, TrendingUp } from "lucide-react";

type BmiCategoryIconProps = {
  category: "Underweight" | "Normal weight" | "Overweight" | "Obese";
  className?: string;
};

export function BmiCategoryIcon({ category, className }: BmiCategoryIconProps) {
  const iconProps = {
    className: cn("h-16 w-16 mx-auto sm:mx-0", className),
    strokeWidth: 1.5,
  };

  switch (category) {
    case "Underweight":
      return <TrendingDown {...iconProps} />;
    case "Normal weight":
      return <CheckCircle2 {...iconProps} />;
    case "Overweight":
      return <TrendingUp {...iconProps} />;
    case "Obese":
      return <AlertTriangle {...iconProps} />;
    default:
      return null;
  }
}
