import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** While something is dragged: no text gets selected, and the cursor stays the same everywhere. Ends by itself. */
export function dragLock(cursor: string) {
  const b = document.body;
  getSelection()?.removeAllRanges();
  b.dataset.dragging = ""; b.style.cursor = cursor;
  const end = () => { delete b.dataset.dragging; b.style.cursor = ""; for (const e of ["pointerup", "pointercancel", "blur"]) removeEventListener(e, end); };
  for (const e of ["pointerup", "pointercancel", "blur"]) addEventListener(e, end);
}

export const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));
