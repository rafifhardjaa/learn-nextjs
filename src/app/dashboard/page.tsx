export default async function Page(){
  await new Promise((resolve) => setTimeout(resolve, 2000));
  return(
    <div className="flex flex-col m-20">
    <h1 className="text-3xl font-black">Dashboard Page</h1>
  </div>
  );
}