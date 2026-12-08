import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/org/activities/Hackaton')({
  component: HackatonComponent,
})

function HackatonComponent() {
  return (
    <h1 className='text-4xl font-extrabold text-white mb-4 tracking-tight'>
      Hello Hackaton Page!
    </h1>
  )
}
