"use client"

import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox"
import { cn } from "@/lib/utils"
import { motion } from "motion/react"
import { useSize } from "@/components/kataaksh/motion"

function Checkbox({ className, ...props }: CheckboxPrimitive.Root.Props) {
  const draw = useSize(0.18)
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={cn(
        "peer relative flex size-4 shrink-0 items-center justify-center rounded-[4px] border border-input transition-colors outline-none group-has-disabled/field:opacity-50 group-has-[:focus-visible]/field-label:ring-0 group-has-[:focus-visible]/field-label:not-data-checked:border-input after:absolute after:-inset-x-3 after:-inset-y-2 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 aria-invalid:aria-checked:border-primary dark:bg-input/30 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 data-checked:border-primary data-checked:bg-primary data-checked:text-primary-foreground group-has-[:focus-visible]/field-label:data-checked:border-primary dark:data-checked:bg-primary",
        className
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        data-slot="checkbox-indicator"
        keepMounted
        render={(box, { checked, indeterminate }) => (
          <span {...box}>
            <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round">
              {/* A tick for all, a dash for some. Drawn from the left. */}
              <motion.path key={indeterminate ? "some" : "all"} d={indeterminate ? "M5 12h14" : "M5 12.5l4.500 4.500L19 7"} initial={false} animate={{ pathLength: checked || indeterminate ? 1 : 0, opacity: checked || indeterminate ? 1 : 0 }} transition={draw} />
            </svg>
          </span>
        )}
        className="grid place-content-center text-current transition-none [&>svg]:size-3.5"
      />
    </CheckboxPrimitive.Root>
  )
}

export { Checkbox }
