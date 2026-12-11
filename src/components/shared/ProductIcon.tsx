import {
  Briefcase,
  Laptop,
  PiggyBank,
  Repeat,
  Target,
  Wallet,
} from "lucide-react";
import type { ProductIconName } from "@/types";

interface ProductIconProps {
  name: ProductIconName;
  className?: string;
}

export function ProductIcon({ name, className }: ProductIconProps) {
  switch (name) {
    case "PiggyBank":
      return <PiggyBank className={className} />;
    case "Repeat":
      return <Repeat className={className} />;
    case "Target":
      return <Target className={className} />;
    case "Wallet":
      return <Wallet className={className} />;
    case "Briefcase":
      return <Briefcase className={className} />;
    case "Laptop":
      return <Laptop className={className} />;
  }
}
