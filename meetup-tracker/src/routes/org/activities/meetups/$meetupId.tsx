import { createFileRoute } from '@tanstack/react-router'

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

type Details = {
  label: string
  value: string | number
}

export const Route = createFileRoute('/org/activities/meetups/$meetupId')({
  loader: async ({ params }): Promise<Meetup> => {
    const res = await fetch(`http://localhost:3001/events/${params.meetupId}`);
    if (!res.ok) throw new Error('Meetups not found');

    return res.json();
  },
  pendingComponent: () => (
    <div className="animate-pulse">Loading meetup data...</div>
  ),
  errorComponent: ({ error }) => (
    <div className="text-red-500">
      {error instanceof Error ? error.message : 'Something went wrong'}
    </div>
  ),
  component: MeetupDetails,
})

function MeetupDetails() {
  const meetup = Route.useLoaderData();

  const details: Array<Details> = [
    { label: 'Date', value: meetup.date },
    { label: 'Location', value: meetup.location },
    { label: 'Attendees', value: meetup.attendees },
    { label: 'City', value: meetup.city },
    { label: 'Tech Stack', value: meetup.tech },
  ]

  return (
    <div className='max-w-2xl mx-auto bg-neutral-900 border border-neutral-800 p-8 rounded-2xl shadow-2xl'>
      <h1 className='text-4xl font-extrabold text-white mb-4 tracking-tight'>
        {meetup.title}
      </h1>

      <p className="text-neutral text-lg mb-8 leading-relaxed">
        {meetup.description}
      </p>

      <div className="bg-neutral-950 rounded-xl border border-neutral-800 overflow-hidden">
        {details.map((detail, index) => {
          if (!detail.value) return null;

          return (
            <div key={detail.label} className='bg-neutral-950 rounded-xl flex justify-between items-center p-4 border-b border-neutral-800'>
              <span
                key={`${detail.label}-${index}`}
                className='text-xl text-neutral-400 font-bold'
              >{detail.label}</span>
              <span
                key={`${detail.value}-${index}`}
                className='text-xl text-emerald-400 font-bold'
              >{detail.value}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
