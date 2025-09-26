import React from 'react';
import { cn } from '../utils/cn';

export function PasswordStrengthMeter({ strength, entropy, className }) {
  const { score, label } = strength;
  
  const getStrengthColor = (label) => {
    switch (label) {
      case 'strong':
        return 'bg-strength-strong';
      case 'medium':
        return 'bg-strength-medium';
      default:
        return 'bg-strength-weak';
    }
  };

  const getStrengthWidth = (score) => {
    return `${Math.min((score / 10) * 100, 100)}%`;
  };

  return (
    <div className={cn('space-y-2', className)}>
      <div className="flex justify-between items-center text-sm">
        <span className="text-muted-foreground">Password Strength:</span>
        <span className={cn(
          'font-medium capitalize',
          label === 'strong' && 'text-strength-strong',
          label === 'medium' && 'text-strength-medium',
          label === 'weak' && 'text-strength-weak'
        )}>
          {label}
        </span>
      </div>
      
      <div className="w-full bg-border rounded-full h-2">
        <div
          className={cn(
            'h-2 rounded-full transition-all duration-300',
            getStrengthColor(label)
          )}
          style={{ width: getStrengthWidth(score) }}
        />
      </div>
      
      <div className="flex justify-between items-center text-xs text-muted-foreground">
        <span>Score: {score}/10</span>
        <span>Entropy: {entropy} bits</span>
      </div>
    </div>
  );
}