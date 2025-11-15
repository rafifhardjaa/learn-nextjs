import { Metadata } from "next";

//static metadata
export const metadata: Metadata ={
  title : "About Page - Next App",
  description : "ini adalah halaman about pada next app",
  keywords : "nextjs, about, next app",
}
export default function Page() {
  return (
    <div className="flex flex-col m-20">
      <h1 className="text-3xl font-black">About Page</h1>
      <p>this is about page</p>
    </div>
  );
}
