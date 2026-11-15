// Copied from Alkamanas UI (MIT, github.com/alkamanas/ui, packages/ui/src/components/ui/toggle-group.tsx)
// and restyled for Rafuna SEO: square chips on film, ink rule, brass when chosen. Behaviour unchanged.
import * as React from 'react';
import { cn } from '@/lib/utils';

type ToggleGroupContextValue = {
  type: 'single' | 'multiple';
  value: string[];
  setPressed: (value: string, pressed: boolean) => void;
};

const ToggleGroupContext = React.createContext<ToggleGroupContextValue | null>(null);

export type ToggleGroupProps = Omit<React.HTMLAttributes<HTMLDivElement>, 'defaultValue'> & {
  type?: 'single' | 'multiple';
  value?: string | string[];
  defaultValue?: string | string[];
  onValueChange?: (value: string | string[]) => void;
};

function normalize(value?: string | string[]) {
  if (!value) return [];
  return Array.isArray(value) ? value : [value];
}

const ToggleGroup = React.forwardRef<HTMLDivElement, ToggleGroupProps>(
  ({ className, type = 'single', value, defaultValue, onValueChange, ...props }, ref) => {
    const [internal, setInternal] = React.useState(() => normalize(defaultValue));
    const current = value === undefined ? internal : normalize(value);

    const setPressed = (item: string, pressed: boolean) => {
      let next: string[];
      if (type === 'single') next = pressed ? [item] : [];
      else {
        const s = new Set(current);
        if (pressed) s.add(item);
        else s.delete(item);
        next = Array.from(s);
      }
      if (value === undefined) setInternal(next);
      onValueChange?.(type === 'single' ? next[0] ?? '' : next);
    };

    return (
      <ToggleGroupContext.Provider value={{ type, value: current, setPressed }}>
        <div ref={ref} role="group" className={cn('flex flex-wrap gap-2', className)} {...props} />
      </ToggleGroupContext.Provider>
    );
  },
);
ToggleGroup.displayName = 'ToggleGroup';

export type ToggleGroupItemProps = React.ButtonHTMLAttributes<HTMLButtonElement> & { value: string };

const ToggleGroupItem = React.forwardRef<HTMLButtonElement, ToggleGroupItemProps>(({ className, value, onClick, children, ...props }, ref) => {
  const ctx = React.useContext(ToggleGroupContext);
  const pressed = ctx?.value.includes(value) ?? false;
  return (
    <button
      ref={ref}
      type="button"
      aria-pressed={pressed}
      data-state={pressed ? 'on' : 'off'}
      className={cn(
        'inline-flex min-h-11 cursor-pointer items-center gap-2 border-[1.5px] border-[var(--color-ink)] bg-transparent px-3.5 text-[0.9375rem] font-semibold [font-family:var(--font-display)] [font-stretch:112%] transition-colors duration-200 hover:bg-[var(--color-film-hi)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--color-brass-ink)] data-[state=on]:bg-[var(--color-ink)] data-[state=on]:text-[var(--color-film)]',
        className,
      )}
      onClick={(e) => {
        onClick?.(e);
        if (!e.defaultPrevented) ctx?.setPressed(value, !pressed);
      }}
      {...props}
    >
      <span aria-hidden="true" className="inline-block size-2.5 rounded-full border-[1.5px] border-current data-[on=true]:bg-[var(--color-brass)]" data-on={pressed} />
      {children}
    </button>
  );
});
ToggleGroupItem.displayName = 'ToggleGroupItem';

export { ToggleGroup, ToggleGroupItem };
