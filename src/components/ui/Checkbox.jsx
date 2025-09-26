import React from 'react';
import { Check } from 'lucide-react';
import { cn } from '../../utils/cn';

export function Checkbox({
  checked,
  onCheckedChange,
  className,
  children,
  id,
  ...props
}) {
  return (
    <div className="flex items-center space-x-2">
      <button
        type="button"
        role="checkbox"
        aria-checked={checked}
        className={cn(
          'peer h-4 w-4 shrink-0 rounded-sm border border-border ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50',
          checked && 'bg-primary text-white',
          className
        )}
        onClick={() => onCheckedChange?.(!checked)}
        {...props}
      >
        {checked && (
          <Check className="h-3 w-3" />
        )}
      </button>
      {children && (
        <label
          htmlFor={id}
          className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
          onClick={() => onCheckedChange?.(!checked)}
        >
          {children}
        </label>
      )}
    </div>
  );
}