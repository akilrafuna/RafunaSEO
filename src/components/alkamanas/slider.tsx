// Copied from Alkamanas UI (MIT, github.com/alkamanas/ui, packages/ui/src/components/ui/slider.tsx)
// and restyled for Rafuna SEO: the glass thumb and dark tokens are gone; the thumb is a survey marker on an ink rule.
import * as React from 'react';
import { Slider as SliderPrimitive } from 'radix-ui';
import { cn } from '@/lib/utils';

type SliderProps = React.ComponentPropsWithoutRef<typeof SliderPrimitive.Root>;

const Slider = React.forwardRef<React.ComponentRef<typeof SliderPrimitive.Root>, SliderProps>(
  ({ className, defaultValue, value, min = 0, max = 100, 'aria-label': ariaLabel, 'aria-labelledby': ariaLabelledBy, ...props }, ref) => {
    const count = (value ?? defaultValue ?? [min]).length;
    return (
      <SliderPrimitive.Root
        ref={ref}
        className={cn('relative flex h-11 w-full touch-pan-y select-none items-center', className)}
        defaultValue={defaultValue}
        value={value}
        min={min}
        max={max}
        {...props}
      >
        <SliderPrimitive.Track className="relative h-[1.5px] grow bg-[var(--color-ink-2)]">
          <SliderPrimitive.Range className="absolute h-[3px] -translate-y-[0.75px] bg-[var(--color-brass)]" />
        </SliderPrimitive.Track>
        {Array.from({ length: count }).map((_, i) => (
          <SliderPrimitive.Thumb
            key={i}
            aria-label={ariaLabelledBy ? undefined : ariaLabel}
            aria-labelledby={ariaLabelledBy}
            className="block size-[24px] cursor-grab rounded-full border-[1.5px] border-[var(--color-ink)] bg-[var(--color-film-hi)] transition-[transform,background-color] duration-200 ease-[var(--ease-out-quart)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-brass-ink)] active:cursor-grabbing active:scale-110 active:bg-[var(--color-orange)] data-[disabled]:opacity-50"
          />
        ))}
      </SliderPrimitive.Root>
    );
  },
);
Slider.displayName = 'Slider';

export { Slider };
