import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Search, RotateCcw } from 'lucide-react';
import { ReactNode } from 'react';

export interface FilterOption {
  value: string;
  label: string;
}

export interface FilterConfig {
  key: string;
  type: 'text' | 'select' | 'date';
  label: string;
  placeholder?: string;
  options?: FilterOption[];
}

interface FilterBarProps {
  filters: FilterConfig[];
  values: Record<string, string>;
  onFilterChange: (key: string, value: string) => void;
  onReset: () => void;
  children?: ReactNode;
  showSearch?: boolean;
  onSearchChange?: (value: string) => void;
}

export function FilterBar({
  filters,
  values,
  onFilterChange,
  onReset,
  children,
  showSearch = true,
  onSearchChange,
}: FilterBarProps) {
  return (
    <div className="space-y-4 mb-6">
      <div className="flex flex-col lg:flex-row gap-4">
        {showSearch && (
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              placeholder="Buscar..."
              className="pl-10 bg-white!"
              onChange={(e) => onSearchChange?.(e.target.value)}
            />
          </div>
        )}

        {filters.map((filter) => (
          <div key={filter.key} className="flex-1 min-w-40">
            {filter.type === 'text' ? (
              <Input
                placeholder={filter.placeholder || filter.label}
                value={values[filter.key] || ''}
                onChange={(e) => onFilterChange(filter.key, e.target.value)}
              />
            ) : filter.type === 'date' ? (
              <Input
                type="date"
                placeholder={filter.placeholder || filter.label}
                value={values[filter.key] || ''}
                onChange={(e) => onFilterChange(filter.key, e.target.value)}
                className="text-sm bg-white!"
              />
            ) : (
              <Select
                value={values[filter.key] || 'all'}
                onValueChange={(value) => onFilterChange(filter.key, value === 'all' ? '' : value)}
              >
                <SelectTrigger className="bg-white!">
                  <SelectValue placeholder={filter.label}/>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos</SelectItem>
                  {filter.options?.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          </div>
        ))}

        <Button
          variant="outline"
          size="icon"
          onClick={onReset}
          className="w-full lg:w-auto hover:text-black! hover:translate-y-0.5 transition-transform hover:shadow-lg hover:shadow-black/10"
        >
          <RotateCcw className="w-4 h-4" />
        </Button>
      </div>

      {children}
    </div>
  );
}
