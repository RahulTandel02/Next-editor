import { cookies } from "next/headers";
import Link from "next/link";
import Image from "next/image";

export default async function Home() {
  // const cookieStore = await cookies();
  // const user: any = JSON.parse(cookieStore.get("user")?.value || "");
  // console.log("User from cookies:", user);
  return (
    <div>
      <div className="container mx-auto p-5 grid grid-cols-4 gap-4">
        <div className="bg-pink-200 p-4 m-2 rounded">
          <div>
            <Image
              src="/images/placeholder.jpg"
              alt="Placeholder"
              width={200}
              height={200}
            />
          </div>
        </div>
        <div className="bg-pink-200 p-4 m-2 rounded">
          <div>
            <Image
              src="/images/placeholder.jpg"
              alt="Placeholder"
              width={200}
              height={200}
            />
          </div>
        </div>
        <div className="bg-pink-200 p-4 m-2 rounded">
          <div>
            <Image
              src="/images/placeholder.jpg"
              alt="Placeholder"
              width={200}
              height={200}
            />
          </div>
        </div>
        <div className="bg-pink-200 p-4 m-2 rounded">
          <div>
            <Image
              src="/images/placeholder.jpg"
              alt="Placeholder"
              width={200}
              height={200}
            />
          </div>
        </div>
        <div className="bg-pink-200 p-4 m-2 rounded">
          <div>
            <Image
              src="/images/placeholder.jpg"
              alt="Placeholder"
              width={200}
              height={200}
            />
          </div>
        </div>
        <div className="bg-pink-200 p-4 m-2 rounded">
          <div>
            <Image
              src="/images/placeholder.jpg"
              alt="Placeholder"
              width={200}
              height={200}
            />
          </div>
        </div>
        <div className="bg-pink-200 p-4 m-2 rounded">
          <div>
            <Image
              src="/images/placeholder.jpg"
              alt="Placeholder"
              width={200}
              height={200}
            />
          </div>
        </div>
        <div className="bg-pink-200 p-4 m-2 rounded">
          <div>
            <Image
              src="/images/placeholder.jpg"
              alt="Placeholder"
              width={200}
              height={200}
            />
          </div>
        </div>
        <div className="bg-pink-200 p-4 m-2 rounded">
          <div>
            <Image
              src="/images/placeholder.jpg"
              alt="Placeholder"
              width={200}
              height={200}
            />
          </div>
        </div>
        <div className="bg-pink-200 p-4 m-2 rounded">
          <div>
            <Image
              src="/images/placeholder.jpg"
              alt="Placeholder"
              width={200}
              height={200}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
