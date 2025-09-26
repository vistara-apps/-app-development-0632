import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { Button } from './ui/Button';
import { CopyButton } from './CopyButton';
import { cn } from '../utils/cn';

export function PasswordInput({ 
  value, 
  onChange, 
  withStrengthMeter = false,
  strengthData,
  placeholder = "Generated password will appear here",
  className,
  ...props 
}) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="space-y-2">
      <div className="relative">
        <input
          type={showPassword ? 'text' : 'password'}
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
          placeholder={placeholder}
          className={cn(
            'input pr-20 font-mono text-sm',
            className
          )}
          {...props}
        />
        <div className="absolute right-1 top-1 flex space-x-1">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setShowPassword(!showPassword)}
            className="h-8 w-8"
          >
            {showPassword ? (
              <EyeOff className="h-4 w-4" />
            ) : (
              <Eye className="h-4 w-4" />
            )}
          </Button>
          <CopyButton 
            text={value} 
            className="h-8 w-8"
            disabled={!value}
          />
        </div>
      </div>
      
      {withStrengthMeter && strengthData && value && (
        <div className="mt-2">
          <PasswordStrengthMeter 
            strength={strengthData} 
            entropy={strengthData.entropy}
          />
        </div>
      )}
    </div>
  );
}