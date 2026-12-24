import type { ReactNode } from "react";

export const navSurface = "border-b border-[#00112d14] bg-[#fefefe]";

const linkStyles = [
  "[@media(hover:hover)]:[&_:is(a,button):hover]:text-[#007391]",
  "[&_:is(a,button):focus-visible]:text-[#007391] [&_:is(a,button):focus-visible]:outline-2 [&_:is(a,button):focus-visible]:outline-offset-2 [&_:is(a,button):focus-visible]:outline-[#006394]",
  "motion-safe:[&_:is(a,button)]:transition-colors motion-safe:[&_:is(a,button)]:duration-200",
  "[&_a[aria-current=page]]:text-[#007391]",
].join(" ");

export function NavShuttle({ children, className, label = "Navigasi utama" }: { children: ReactNode; className: string; label?: string }) {
  return (
    <nav aria-label={label} className={`${className} ${linkStyles}`}>
      {children}
    </nav>
  );
}
