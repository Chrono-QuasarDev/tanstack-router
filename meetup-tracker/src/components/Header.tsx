import { Link } from "@tanstack/react-router";

export const Header = () => {
  return (
    <header className="flex justify-between border-b border-neutral-800 pb-4 mb-8">
      <Link to="/">
        <h1 className="text-4xl">Tanstack Router</h1>
      </Link>
      <nav className="flex gap-6 mt-4">
        <a
          target="_blank"
          rel="noopener noreferrer"
          href="https://github.com/Chrono-QuasarDev"
        >
          Github
        </a>
        <a
          target="_blank"
          rel="noopener noreferrer"
          href="#"
        >
          Instagram
        </a>
        <a
          target="_blank"
          rel="noopener noreferrer"
          href="#"
        >
          LinkedIn
        </a>

        <Link to="/about">About</Link>
        <Link to="/org/activities/meetups">Meetups</Link>
        <Link to="/org/activities/posts">Post</Link>
      </nav>
    </header>
  );
}