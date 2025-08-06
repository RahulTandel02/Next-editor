import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex  flex-row justify-between items-center p-4  text-white">
      <h1 className="text-2xl text-rose-500 font-bold">BLOG</h1>
      <div>
        <ul className="flex flex-row gap-5 items-center">
          <li>
            <Link className="text-rose-500" href="#">
              Home
            </Link>
          </li>
          <li>
            <button className="bg-rose-500 text-white p-2 rounded">
              <Link href="/landing/update-blog">Create Post</Link>
            </button>
          </li>
          {/* <li>Profile</li> */}
        </ul>
      </div>
    </nav>
  );
}
