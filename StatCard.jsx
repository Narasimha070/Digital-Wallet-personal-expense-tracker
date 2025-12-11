export default function StatCard({ label, value, caption, accent = 'primary' }) {
  const colorClasses =
    accent === 'danger'
      ? 'text-danger bg-danger/10'
      : accent === 'success'
        ? 'text-success bg-success/10'
        : 'text-primary bg-primary/10'

  return (
    <div className="rounded-lg border border-slate-300 bg-slate-800 p-6 dark:border-slate-600 dark:bg-slate-900">
      <p className="text-sm font-medium text-slate-300 dark:text-slate-400">{label}</p>
      <p className="mt-3 text-3xl font-semibold text-white dark:text-white">{value}</p>
      {caption ? (
        <span
          className={`mt-3 inline-flex items-center rounded-lg px-3 py-1 text-xs font-semibold ${colorClasses}`}
        >
          {caption}
        </span>
      ) : null}
    </div>
  )
}

