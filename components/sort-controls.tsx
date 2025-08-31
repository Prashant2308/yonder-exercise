'use client';

import { ArrowUpDown, ArrowUp, ArrowDown } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface SortControlsProps {
  sortBy: string;
  sortOrder: string;
  onSortChange: (sortBy: string, sortOrder: string) => void;
  disabled?: boolean;
}

const sortOptions = [
  { value: 'name', label: 'Country Name' },
  { value: 'capital', label: 'Capital City' },
  { value: 'population', label: 'Population' },
];

export function SortControls({ 
  sortBy, 
  sortOrder, 
  onSortChange, 
  disabled = false 
}: SortControlsProps) {
  const handleSortByChange = (newSortBy: string) => {
    // If clicking the same sort field, toggle order
    if (newSortBy === sortBy) {
      const newOrder = sortOrder === 'asc' ? 'desc' : 'asc';
      onSortChange(newSortBy, newOrder);
    } else {
      // If clicking a different field, default to ascending
      onSortChange(newSortBy, 'asc');
    }
  };

  const getSortIcon = (option: string) => {
    if (option !== sortBy) {
      return <ArrowUpDown className="h-4 w-4" />;
    }
    return sortOrder === 'asc' 
      ? <ArrowUp className="h-4 w-4" /> 
      : <ArrowDown className="h-4 w-4" />;
  };

  return (
    <div className="flex items-center gap-2">
      <span className="text-sm text-gray-600 font-medium">Sort by:</span>
      <div className="flex gap-1">
        {sortOptions.map((option) => {
          const isActive = option.value === sortBy;
          
          return (
            <Button
              key={option.value}
              variant={isActive ? "default" : "outline"}
              size="sm"
              onClick={() => handleSortByChange(option.value)}
              disabled={disabled}
              className={`
                flex items-center gap-1 text-xs
                ${isActive 
                  ? 'bg-blue-600 text-white hover:bg-blue-700' 
                  : 'text-gray-700 hover:bg-gray-50'
                }
              `}
            >
              {option.label}
              {getSortIcon(option.value)}
            </Button>
          );
        })}
      </div>
    </div>
  );
}