import { GitBranch, GitFork } from 'lucide-react'

interface RepositoryInputProps {
  value?: string
  onChange?: (value: string) => void
  onSubmit?: () => void
  buttonLabel?: string
  compact?: boolean
}

export function RepositoryInput({ value = 'https://github.com/username/repository', onChange, onSubmit, buttonLabel = 'Analyze Repository', compact = false }: RepositoryInputProps) {
  return (
    <div className={compact ? 'repository-input compact' : 'repository-input'}>
      <div className="repository-input__field">
        <GitFork size={18} />
        <input
          value={value}
          onChange={(event) => onChange?.(event.target.value)}
          placeholder="https://github.com/username/repository"
        />
      </div>
      <button type="button" onClick={onSubmit} className="primary-button">
        <GitBranch size={16} />
        {buttonLabel}
      </button>
    </div>
  )
}
