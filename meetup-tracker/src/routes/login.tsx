import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { z } from 'zod'

const loginSearchSchema = z.object({
  alert: z.string().optional(),
})

export const Route = createFileRoute('/login')({
  validateSearch: loginSearchSchema,
  component: LoginComponent,
})

function LoginComponent() {
  const { alert } = Route.useSearch()
  const { auth } = Route.useRouteContext()
  const navigate = useNavigate()

  const isLoggedIn = auth.isAuthenticated()

  const handleLogin = () => {
    auth.login()
    navigate({ to: '/org/activities/meetups/create' })
  }

  const handleLogout = () => {
    auth.logout()
    navigate({ to: '/org/activities/meetups' })
  }

  return (
    <div className="max-w-md mx-auto bg-neutral-900 border border-neutral-800 p-8 rounded-2xl shadow-2xl space-y-6">
      <h1 className="text-3xl font-extrabold text-white">Login</h1>

      {alert && (
        <div className="p-3 rounded-lg bg-amber-950/60 border border-amber-700 text-amber-300 text-sm">
          {alert}
        </div>
      )}

      {isLoggedIn ? (
        <div className="space-y-4">
          <p className="text-neutral-300">You are currently logged in.</p>
          <button
            onClick={handleLogout}
            className="w-full bg-neutral-700 hover:bg-neutral-600 text-white px-4 py-2 rounded font-bold cursor-pointer"
          >
            Logout
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          <p className="text-neutral-400">
            Sign in to create and manage meetups.
          </p>
          <button
            onClick={handleLogin}
            className="w-full bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded font-bold cursor-pointer"
          >
            Login
          </button>
        </div>
      )}
    </div>
  )
}
