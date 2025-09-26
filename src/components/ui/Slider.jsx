import React, { useState, useRef, useCallback } from 'react';
import { cn } from '../../utils/cn';

export function Slider({
  value = [50],
  onValueChange,
  max = 100,
  min = 0,
  step = 1,
  className,
  ...props
}) {
  const [isDragging, setIsDragging] = useState(false);
  const trackRef = useRef(null);

  const handleMouseDown = useCallback((e) => {
    setIsDragging(true);
    updateValue(e);
  }, []);

  const handleMouseMove = useCallback((e) => {
    if (isDragging) {
      updateValue(e);
    }
  }, [isDragging]);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  const updateValue = useCallback((e) => {
    if (!trackRef.current) return;
    
    const rect = trackRef.current.getBoundingClientRect();
    const percent = Math.min(Math.max((e.clientX - rect.left) / rect.width, 0), 1);
    const newValue = Math.round((min + percent * (max - min)) / step) * step;
    
    if (onValueChange) {
      onValueChange([newValue]);
    }
  }, [min, max, step, onValueChange]);

  React.useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isDragging, handleMouseMove, handleMouseUp]);

  const percentage = ((value[0] - min) / (max - min)) * 100;

  return (
    <div className={cn('slider', className)} {...props}>
      <div
        ref={trackRef}
        className="slider-track"
        onMouseDown={handleMouseDown}
      >
        <div
          className="slider-range"
          style={{ width: `${percentage}%` }}
        />
      </div>
      <div
        className="slider-thumb"
        style={{ left: `calc(${percentage}% - 10px)` }}
        onMouseDown={handleMouseDown}
      />
    </div>
  );
}