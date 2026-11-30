import type { SVGProps } from "react";

export type WindowOutline24Props = SVGProps<SVGSVGElement> & {
  strokeWidth?: number | string;
  corners?: "round" | "square";
};

export function WindowOutline24({
  strokeWidth = 1.5,
  corners = "round",
  ...props
}: WindowOutline24Props) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" aria-hidden="true" focusable="false" {...props}><line x1="2" y1="10" x2="22" y2="10" fill="none" stroke="currentColor" strokeMiterlimit="10" strokeWidth={strokeWidth} data-color="color-2" data-cap="butt" strokeLinejoin={corners === "round" ? "round" : "miter"} strokeLinecap={corners === "round" ? "round" : "butt"}></line><rect x="2" y="4" width={20} height={16} rx="2" ry="2" fill="none" stroke="currentColor" strokeMiterlimit="10" strokeWidth={strokeWidth} strokeLinejoin={corners === "round" ? "round" : "miter"} strokeLinecap={corners === "round" ? "round" : "square"}></rect><circle cx="5" cy="7" r="1" fill="currentColor" strokeWidth={0} data-color="color-2" data-cap="butt"></circle><circle cx="8" cy="7" r="1" fill="currentColor" strokeWidth={0} data-color="color-2" data-cap="butt"></circle></svg>
  );
}
