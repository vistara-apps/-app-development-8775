import React from 'react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { cn } from '@/lib/utils'

export function NumericInput({ 
  label, 
  value, 
  onChange, 
  placeholder, 
  unit, 
  className,
  ...props 
}) {
  const handleChange = (e) => {
    const newValue = e.target.value
    // Allow empty string, numbers, and decimals
    if (newValue === '' || /^\d*\.?\d*$/.test(newValue)) {
      onChange(newValue)
    }
  }

  return (
    <div className={cn("space-y-2", className)}>
      {label && <Label htmlFor={label}>{label}</Label>}
      <div className="relative">
        <Input
          id={label}
          type="text"
          value={value}
          onChange={handleChange}
          placeholder={placeholder}
          className="pr-12"
          {...props}
        />
        {unit && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
            {unit}
          </div>
        )}
      </div>
    </div>
  )
}