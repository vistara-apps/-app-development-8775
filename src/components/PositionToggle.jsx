import React from 'react'
import { Button } from '@/components/ui/button'
import { TrendingUp, TrendingDown } from 'lucide-react'
import { cn } from '@/lib/utils'

export function PositionToggle({ value, onChange }) {
  return (
    <div className="flex rounded-md border border-border overflow-hidden">
      <Button
        variant={value === 'long' ? 'default' : 'ghost'}
        className={cn(
          "flex-1 rounded-none gap-2",
          value === 'long' && "bg-accent text-accent-foreground"
        )}
        onClick={() => onChange('long')}
      >
        <TrendingUp className="w-4 h-4" />
        Long
      </Button>
      <Button
        variant={value === 'short' ? 'default' : 'ghost'}
        className={cn(
          "flex-1 rounded-none gap-2",
          value === 'short' && "bg-destructive text-destructive-foreground"
        )}
        onClick={() => onChange('short')}
      >
        <TrendingDown className="w-4 h-4" />
        Short
      </Button>
    </div>
  )
}