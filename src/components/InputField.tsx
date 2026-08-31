import { forwardRef } from 'react'

interface InputFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string
}

const InputField = forwardRef<HTMLInputElement, InputFieldProps>(
  ({ label, className = '', ...props }, ref) => {
    return (
      <div className="flex flex-col gap-1.5">
        <label className="font-label text-label-bold uppercase text-outline tracking-widest">
          {label}
        </label>
        <input
          ref={ref}
          className={`bg-surface-container-high text-on-surface font-body px-4 py-3 border-0 border-b-2 border-primary-container outline-none transition-colors focus:border-primary placeholder:text-surface-bright ${className}`}
          {...props}
        />
      </div>
    )
  }
)

InputField.displayName = 'InputField'

export default InputField
