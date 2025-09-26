import React, { useState } from 'react';
import { Copy, Check } from 'lucide-react';
import { Button } from './ui/Button';
import { useToast } from './ui/Toast';

export function CopyButton({ text, className, ...props }) {
  const [isCopied, setIsCopied] = useState(false);
  const { addToast } = useToast();

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setIsCopied(true);
      addToast({
        variant: 'success',
        title: 'Copied!',
        description: 'Password copied to clipboard',
        duration: 2000,
      });
      
      setTimeout(() => setIsCopied(false), 2000);
    } catch (err) {
      addToast({
        variant: 'error',
        title: 'Copy failed',
        description: 'Unable to copy to clipboard',
      });
    }
  };

  return (
    <Button
      variant="secondary"
      size="icon"
      onClick={handleCopy}
      className={className}
      {...props}
    >
      {isCopied ? (
        <Check className="h-4 w-4 text-strength-strong" />
      ) : (
        <Copy className="h-4 w-4" />
      )}
    </Button>
  );
}