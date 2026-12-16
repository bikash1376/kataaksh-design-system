import { Slider as SliderPrimitive } from "@base-ui/react/slider"
import { cn } from "@/lib/utils"

/** sm: product, ink. lg: website, indigo with a bigger thumb. Two values give two thumbs. */
function Slider({ className, defaultValue, value, min = 0, max = 100, size = "sm", thumbLabels, valueText, ...props }: SliderPrimitive.Root.Props & { size?: "sm" | "lg"; thumbLabels?: string[]; valueText?: (n: number) => string }) {
  const now = value ?? defaultValue ?? min, count = Array.isArray(now) ? now.length : 1, lg = size === "lg"
  return (
    <SliderPrimitive.Root className={cn("w-full", className)} data-slot="slider" defaultValue={defaultValue} value={value} min={min} max={max} thumbAlignment="edge" {...props}>
      <SliderPrimitive.Control className="relative flex h-6 w-full cursor-pointer touch-none items-center select-none data-disabled:cursor-not-allowed data-disabled:opacity-50">
        <SliderPrimitive.Track data-slot="slider-track" className="relative h-1 w-full grow rounded-full bg-[var(--k-line-strong)]">
          <SliderPrimitive.Indicator data-slot="slider-range" className={cn("h-full rounded-full", lg ? "bg-[var(--k-indigo)]" : "bg-[var(--k-ink)]")} />
          {Array.from({ length: count }, (_, i) => (
            <SliderPrimitive.Thumb
              key={i} index={i} data-slot="slider-thumb"
              getAriaLabel={thumbLabels ? () => thumbLabels[i] : undefined}
              getAriaValueText={valueText ? (_f, v) => valueText(v) : undefined}
              className={cn("block shrink-0 cursor-grab rounded-full bg-[var(--k-bg-raise)] shadow-[0_1px_3px_rgb(0_0_0/.16)] transition-[scale] duration-150 after:absolute after:-inset-3.5 hover:scale-110 active:scale-110 active:cursor-grabbing has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-[var(--k-blue)]", lg ? "size-5 border-[3px] border-[var(--k-indigo)]" : "size-4 border-2 border-[var(--k-ink)]")}
            />
          ))}
        </SliderPrimitive.Track>
      </SliderPrimitive.Control>
    </SliderPrimitive.Root>
  )
}

export { Slider }
