import { createFileRoute, Link } from '@tanstack/react-router'
import { z } from 'zod'

type Meetup = {
  id: string
  title: string
  date: string
  location: string
  description: string
  attendees: number
  city: string
  tech: string
}

const searchSchema = z.object({
  city: z.string().default('all').catch('all'),
  tech: z.string().default('all').catch('all'),
})

export const Route = createFileRoute('/org/activities/meetups/')({
  validateSearch: searchSchema,
  loaderDeps: ({ search: { city, tech } }) => ({ city, tech }),
  loader: async ({ deps }): Promise<Meetup[]> => {
    const res = await fetch('http://localhost:3001/events');
    let events: Meetup[] = await res.json();

    if (deps.city && deps.city !== 'all') {
      events = events.filter((event) =>
        event.city.toLowerCase().includes(deps.city.toLowerCase()),
      )
    }

    if (deps.tech && deps.tech !== 'all') {
      events = events.filter((event) =>
        event.tech.toLowerCase().includes(deps.tech.toLowerCase())
      )
    }

    return events;
  },
  pendingComponent: () => (
    <div className="animate-pulse">Loading meetup data...</div>
  ),
  errorComponent: ({ error }) => (
    <div className="text-red-500">
      {error instanceof Error ? error.message : 'Something went wrong'}
    </div>
  ),
  component: MeetupComponent,
})

function MeetupComponent() {
  const meetups = Route.useLoaderData();
  const { city, tech } = Route.useSearch();
  const navigate = Route.useNavigate();

  const handleFilter = () => {
    navigate({ search: { city: 'Bengaluru', tech: 'Full-Stack' } });
  }

  const clearFilter = () => {
    navigate({ search: { city: 'all', tech: 'all' } })
  }

  return (
    <div className='space-y-6'>
      <div className='flex gap-4 items-center bg-neutral-900 rounded'>
        <input
          className='p-2 text-white border border-emerald-700 rounded'
          type="text"
          placeholder='Enter your city here'
          value={city === 'all' ? '' : city}
          onChange={(event) => {
            const value = event.target.value;
            navigate({
              search: (prev) => ({ ...prev, city: value || 'all' })
            })
          }}
        />
        <input
          className='p-2 text-white border border-emerald-700 rounded'
          type="text"
          placeholder='Enter the Tech stack here'
          value={tech === 'all' ? '' : tech}
          onChange={(event) => {
            const value = event.target.value;
            navigate({
              search: (prev) => ({ ...prev, tech: value || 'all' })
            })
          }}
        />
        <button
          onClick={handleFilter}
          className='bg-emerald-600 text-white px-4 py-2 rounded font-bold cursor-pointer'
        >
          Filter Events
        </button>
        <button
          onClick={clearFilter}
          className='bg-neutral-700 text-white px-4 py-2 rounded font-bold'
        >
          Clear
        </button>
      </div>

      <div>
        <Link
          className='bg-emerald-600 text-white px-4 py-2 rounded font-bold cursor-pointer'
          to='/org/activities/meetups/create'
        >
          {' '}
          Create
        </Link>
      </div>

      <div className="grid gap-4">
        {meetups.length === 0 ? (
          <p className='text-neutral-500'>No meetups found for this filter</p>
        ) : (
          meetups.map((meetup) => (
            <Link
              key={meetup.id}
              to="/org/activities/meetups/$meetupId"
              params={{ meetupId: meetup.id }}
              className='block p-4 border border-neutral-700 rounded-lg hover:border-emerald-500 transition-colors'
            >
              <h3 className='text-xl font-bold text-white'>{meetup.title}</h3>
              <p className='text-neutral-400'>{meetup.location}</p>
            </Link>
          ))
        )}
      </div>
    </div>
  )
}
