interface FormSelectProps {
  label: string
  value: string
  onChange: (value: string) => void
  options: string[]
  helpText: string
}

export default function FormSelect({
  label,
  value,
  onChange,
  options,
  helpText,
}: FormSelectProps) {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-foreground">
        {label}
      </label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-3 py-2 rounded-md border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-background"
      >
        <option value="">Select an option</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      <p className="text-xs text-muted-foreground">{helpText}</p>
    </div>
  )
}
