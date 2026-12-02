interface LoadingStateProps {
  label: string;
}

export const LoadingState = ({ label }: LoadingStateProps) => (
  <div role="status" className="flex min-h-48 items-center justify-center gap-3 text-sm text-neutral-600">
    <span aria-hidden="true" className="h-5 w-5 animate-spin rounded-full border-2 border-neutral-200 border-t-accent" />
    <span>{label}</span>
  </div>
);