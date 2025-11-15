"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
export default function productLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  function handleClick() {
    console.log("clicked!");
    router.push("/dashboard");
  }
  return (
    <>
      <ul className="flex gap-4 justify-between mx-10 my-3">
        <li className=" text-indigo-300 font-semibold">
          <Link href="/product/electronic" style = {{color: "indigo"}}>Electronica</Link>
        </li>
        <li className=" text-indigo-300 font-semibold">
          <Link href="/product/fashion" style = {{color: "indigo"}}>Fashion</Link>
        </li>
        <li className=" text-indigo-300 font-semibold">
          <Link href="/product/sport" style = {{color: "indigo"}}>Sport</Link>
        </li>
        <button
          className="bg-blue-500 text-white px-15 py-1 rounded"
          onClick={handleClick}
        >
          Go to Dashboard
        </button>
        {children}
      </ul>
    </>
  );
}
