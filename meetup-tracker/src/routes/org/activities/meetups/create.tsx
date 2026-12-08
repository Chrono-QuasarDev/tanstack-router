import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute('/org/activities/meetups/create')({
  beforeLoad: ({ context }) => {
    if (!context.auth.isAuthenticated()) {
      throw redirect({
        to: '/login',
        search: {
          alert: 'You must be logged in to create a meetup',
        },
      })
    }
  },
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/org/activities/meetups/create"!</div>
}