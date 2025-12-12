interface FormInputProps {
  label: string
  placeholder: string
  helpText: string
  value: string
  onChange: (value: string) => void
  type?: 'text' | 'number'
}

export default function FormInput({
  label,
  placeholder,
  helpText,
  value,
  onChange,
  type = 'text',
}: FormInputProps) {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-foreground">
        {label}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-3 py-2 rounded-md border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-background"
      />
      <p className="text-xs text-muted-foreground">{helpText}</p>
    </div>
  )
}
