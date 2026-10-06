import red from "@/assets/vice-red.png.asset.json";
import white from "@/assets/vice-white.png.asset.json";
import { cn } from "@/lib/utils";

/** Renders the provided logo file, cropped to the mark; dark backdrop blends away. */
export function Logo({ variant = "white", className }: { variant?: "white" | "red"; className?: string }) {
  return (
    <span className={cn("logo-mark", className)} aria-label="Vice" role="img">
      <img src={variant === "red" ? red.url : white.url} alt="" draggable={false} />
    </span>
  );
}
