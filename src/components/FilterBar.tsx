import { LucideIcon } from 'lucide-react'
import Button from './ui/Button'

interface FilterOption {
  value: string
  label: string
  icon: LucideIcon
}

interface FilterBarProps {
  options: FilterOption[]
  activeFilter: string
  onFilterChange: (value: string) => void
  className?: string
}

export default function FilterBar({
  options,
  activeFilter,
  onFilterChange,
  className = ''
}: FilterBarProps) {
  return (
    <div className={`flex flex-wrap gap-2 ${className}`}>
      {options.map((option) => {
        const Icon = option.icon
        return (
          <Button
            key={option.value}
            variant={activeFilter === option.value ? 'default' : 'outline'}
            size="sm"
            onClick={() => onFilterChange(option.value)}
            className="flex items-center gap-2"
          >
            <Icon className="h-4 w-4" />
            {option.label}
          </Button>
        )
      })}
    </div>
  )
}
