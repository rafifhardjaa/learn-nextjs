"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { usePathname } from "next/navigation";
export default function ProductLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter()
  const pathname = usePathname()
  console.log("Current Pathname:", pathname);
  function handleClick() {
    console.log("button clicked!");
    router.push("/dashboard");
  }
  return (
    <>
      <ul className="flex gap-4 justify-between mx-10 my-3">
        <li className={`${pathname == "/product/electronic"? "text-red-500" : "text-indigo-500" } font-semibold`}>
          <Link href="/product/electronic">Electronica</Link>
        </li>
        <li className={`${pathname == "/product/fashion"? "text-red-500" : "text-indigo-500" } font-semibold`}>
          <Link href="/product/fashion">Fashion</Link>
        </li>
        <li className={`${pathname == "/product/sport"? "text-red-500" : "text-indigo-500" } font-semibold`}>
          <Link href="/product/sport">Sport</Link>
        </li>
        <button
          className="bg-red-500 text-white px-3 py-1 rounded-md w-fit flex-none"
          onClick={handleClick}
        >
          Go to Dashboard
        </button>
      </ul>
        {children}
    </>
  );
}
