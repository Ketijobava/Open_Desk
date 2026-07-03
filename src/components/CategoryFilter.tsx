import React from 'react';
import { categories } from '../data/categories';
import { useLanguage } from '../context/LanguageContext';
import { Check, Hash } from 'lucide-react';

interface CategoryFilterProps {
  selectedCategories: string[];
  onChange: (categories: string[]) => void;
  multiSelect?: boolean;
  label?: string;
}

export const CategoryFilter: React.FC<CategoryFilterProps> = ({
  selectedCategories,
  onChange,
  multiSelect = true,
  label
}) => {
  const { t } = useLanguage();

  const handleToggle = (category: string) => {
    if (multiSelect) {
      if (selectedCategories.includes(category)) {
        onChange(selectedCategories.filter(c => c !== category));
      } else {
        onChange([...selectedCategories, category]);
      }
    } else {
      if (selectedCategories.includes(category)) {
        onChange([]); // clear if clicked again in single select
      } else {
        onChange([category]);
      }
    }
  };

  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 tracking-tight">
          {label}
        </label>
      )}
      <div className="flex flex-wrap gap-2">
        {categories.map((category) => {
          const isSelected = selectedCategories.includes(category);
          // Look up translation, fall back to key
          const displayName = t.categories[category] || category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => handleToggle(category)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200 border cursor-pointer ${
                isSelected
                  ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm dark:shadow-none scale-[1.03]'
                  : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              {isSelected ? (
                <Check className="w-3.5 h-3.5" />
              ) : (
                <Hash className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500" />
              )}
              {displayName}
            </button>
          );
        })}
      </div>
    </div>
  );
};
