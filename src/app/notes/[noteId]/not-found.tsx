"use client"
import { usePathname } from "next/navigation"

export default function NotFound() {
  const pathname = usePathname().split("/")
  console.log(pathname[pathname.length - 1])
  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <h1 className="text-5xl font-bold">404 - Not Found</h1>
      <p className="mt-4">The requested page at <code>{pathname[pathname.length - 1]}</code> was not found.</p>
    </div>
  );
}
