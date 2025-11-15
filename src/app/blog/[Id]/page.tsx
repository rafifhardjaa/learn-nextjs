
export default async function Page({
  params,
}: { 
  params: Promise<{ blogId: string }>;
}) {
  const { blogId } = await params;
  return (
    <div className="flex flex-col m-20">
      <h1 className="text-3xl font-black">Blog Detail Page</h1>
      <p>ini adalah catatan dari Blog Detail {blogId}</p>
    </div>
  );
}
