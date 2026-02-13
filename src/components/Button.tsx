import { ButtonHTMLAttributes, forwardRef } from 'react'
import { cn } from '../lib/utils'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  size?: 'sm' | 'md' | 'lg'
}

const sizeClasses = {
  sm: 'px-3 py-1 text-sm',
  md: 'px-4 py-2 text-base',
  lg: 'px-8 py-6 text-lg',
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, size = 'md', ...props }, ref) => (
    <button
      ref={ref}
      className={cn(
        'inline-flex items-center justify-center rounded-full font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2',
        sizeClasses[size],
        'bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg hover:shadow-xl',
        className,
      )}
      {...props}
    />
  ),
)

Button.displayName = 'Button'

export { Button }
