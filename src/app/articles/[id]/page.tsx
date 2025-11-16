"use client";
import { use } from "react";

export default function Page({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ lang?: string }>;
}) {
  const { id } = use(params);
  const { lang } = use(searchParams);

  return (
    <div className="flex flex-col m-20">
      <h1 className="text-3xl font-black">
        Article Detail Page dengan {id} dan menggunakan bahasa {lang}
      </h1>
    </div>
  );
}
