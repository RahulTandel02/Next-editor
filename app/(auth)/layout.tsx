import { redirect } from "next/navigation";
import { cookies } from "next/headers";

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cookieStore = await cookies();
  const user = cookieStore.get("user");
  // if (user) {
  //   redirect("/");
  // }

  return <div>{children}</div>;
}
