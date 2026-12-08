export function LoadingState() {
  return (
    <div className="min-h-[50vh] grid place-items-center" role="status" aria-label="Loading page">
      <span className="h-8 w-8 animate-spin rounded-full border-2 border-slate-200 border-t-medical-teal" />
    </div>
  )
}
