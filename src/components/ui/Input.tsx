import React from 'react'
import { cn } from '../../lib/utils'

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  helperText?: string
}

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string
  error?: string
  helperText?: string
}

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string
  error?: string
  helperText?: string
  options: { value: string; label: string }[]
}

const baseInputStyles = cn(
  'w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3',
  'text-white placeholder:text-white/30',
  'focus:outline-none focus:border-belvi-peach/50 focus:ring-1 focus:ring-belvi-peach/30',
  'transition-colors duration-200'
)

const labelStyles = 'block text-xs font-semibold uppercase tracking-widest text-white/60 mb-2'
const errorStyles = 'text-red-400 text-xs mt-1'
const helperStyles = 'text-white/40 text-xs mt-1'

export function Input({ label, error, helperText, className, ...props }: InputProps) {
  return (
    <div className="w-full">
      {label && <label className={labelStyles}>{label}</label>}
      <input
        className={cn(
          baseInputStyles,
          error && 'border-red-400 focus:border-red-400 focus:ring-red-400/30',
          className
        )}
        {...props}
      />
      {error && <p className={errorStyles}>{error}</p>}
      {helperText && !error && <p className={helperStyles}>{helperText}</p>}
    </div>
  )
}

export function Textarea({ label, error, helperText, className, ...props }: TextareaProps) {
  return (
    <div className="w-full">
      {label && <label className={labelStyles}>{label}</label>}
      <textarea
        className={cn(
          baseInputStyles,
          'min-h-[120px] resize-y',
          error && 'border-red-400 focus:border-red-400 focus:ring-red-400/30',
          className
        )}
        {...props}
      />
      {error && <p className={errorStyles}>{error}</p>}
      {helperText && !error && <p className={helperStyles}>{helperText}</p>}
    </div>
  )
}

export function Select({ label, error, helperText, options, className, ...props }: SelectProps) {
  return (
    <div className="w-full">
      {label && <label className={labelStyles}>{label}</label>}
      <select
        className={cn(
          baseInputStyles,
          'appearance-none cursor-pointer',
          'bg-[url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' fill=\'none\' viewBox=\'0 0 24 24\' stroke=\'%23999\'%3E%3Cpath stroke-linecap=\'round\' stroke-linejoin=\'round\' stroke-width=\'2\' d=\'M19 9l-7 7-7-7\'/%3E%3C/svg%3E")]',
          'bg-no-repeat bg-[right_1rem_center] bg-[length:1.25rem]',
          error && 'border-red-400 focus:border-red-400 focus:ring-red-400/30',
          className
        )}
        {...props}
      >
        <option value="" disabled>
          {props.placeholder || 'Seleccionar...'}
        </option>
        {options.map((option) => (
          <option key={option.value} value={option.value} className="bg-belvi-dark">
            {option.label}
          </option>
        ))}
      </select>
      {error && <p className={errorStyles}>{error}</p>}
      {helperText && !error && <p className={helperStyles}>{helperText}</p>}
    </div>
  )
}
