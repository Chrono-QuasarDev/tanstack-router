import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/')({ component: Home })

function Home() {
  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold">Welcome to TanStack Start</h1>
      <p className="text-sm font-medium mt-2 mb-2 text-gray-300">
        This is a Meetup Tracker app built using Tanstack Router. We will learn static routing, dynamic routing, nested routing, and data loading.
        Apart from this, we will also look into advanced concepts like search and query, route context, and code splitting.
      </p>

      <div className='flex gap-4 mt-8'>
        <Link
          className='bg-emerald-700 text-white px-4 py-4 rounded font-bold cursor-pointer'
          to='/org/activities/Hackaton'
        >
          Go To Hackaton
        </Link>
        <button
          className='bg-emerald-700 text-white px-4 py-2 rounded font-bold cursor-pointer'
        >
          Click
        </button>
      </div>
    </div>
  )
}
