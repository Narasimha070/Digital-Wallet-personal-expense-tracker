import { Link, NavLink, Outlet } from 'react-router-dom'
import { useFinance } from '../context/FinanceContext.jsx'

const navigation = [
  { name: 'Dashboard', path: '/dashboard' },
  { name: 'Transactions', path: '/transactions' },
  { name: 'Budgets', path: '/budgets' },
  { name: 'Summary', path: '/summary' },
  { name: 'Settings', path: '/settings' },
]

export default function Layout() {
  const { totals } = useFinance()

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-900 dark:text-slate-100">
      <div className="mx-auto flex min-h-screen max-w-6xl flex-col px-4 pb-6 pt-4 sm:px-6 lg:px-8 lg:pt-6">
        <header className="mb-4 flex flex-col gap-4 rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-800 sm:flex-row sm:items-center sm:justify-between lg:mb-6">
          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="flex items-center gap-2 rounded-lg bg-emerald-500 px-3 py-2 text-sm font-semibold text-white"
            >
              <span className="inline-flex h-7 w-7 items-center justify-center rounded bg-white text-emerald-500 text-sm font-bold">
                ₹
              </span>
              <span className="text-base sm:text-lg">DigitalWallet</span>
            </Link>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-end">
            <nav className="flex flex-wrap gap-1 rounded-lg bg-slate-100 p-1 text-xs dark:bg-slate-700 sm:text-sm">
              {navigation.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    [
                      'inline-flex items-center justify-center rounded px-3 py-1.5 font-medium transition-colors',
                      isActive
                        ? 'bg-emerald-500 text-white'
                        : 'text-slate-600 hover:bg-slate-200 dark:text-slate-300 dark:hover:bg-slate-600',
                    ].join(' ')
                  }
                >
                  {item.name}
                </NavLink>
              ))}
            </nav>

            <div className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-800 sm:text-sm">
              <div className="flex flex-col">
                <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  Balance
                </span>
                <span className="text-base font-semibold text-emerald-600 dark:text-emerald-400 sm:text-lg">
                  ₹{totals.balance.toLocaleString('en-IN')}
                </span>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-800 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

