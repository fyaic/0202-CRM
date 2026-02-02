import { cn } from '@/lib/utils';
import logoSrc from '@/assets/ddd-logo-en.png';

interface LogoProps {
  className?: string;
  collapsed?: boolean;
}

export default function Logo({ className, collapsed }: LogoProps) {
  return (
    <div className={cn("flex items-center justify-center", className)}>
      <img
        src={logoSrc}
        alt="DIDADI Logo"
        className={cn(
          "h-full transition-all duration-300",
          collapsed ? "w-10 object-cover object-left" : "w-auto object-contain"
        )}
      />
    </div>
  );
}
