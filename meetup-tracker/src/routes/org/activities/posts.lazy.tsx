import { createLazyFileRoute } from '@tanstack/react-router'

export const Route = createLazyFileRoute('/org/activities/posts')({
  component: PostComponent,
})

function PostComponent() {
  const posts = Route.useLoaderData();
  return (
    <div>
      <h1 className='text-4xl text-white font-extrabold mb-4 tracking-tight'>
        Posts
      </h1>
      <ul className='m-3'>
        {posts.map((post) => (
          <li className="text-2xl p-2">
            {post.title}
          </li>
        ))}
      </ul>
    </div>
  )
}
