export default async function Page({params}: {
  params: Promise<{slug: string[]}>
}) {
  const { slug } = await params;
  console.log(slug);
  if (slug?.length == 1){
    return(
      <div className="flex flex-col m-20">
        <h1 className="text-3xl font-black">Shop Page</h1>
        <p>Category - {slug[0]}</p>
      </div>
    );
  }
  else   if (slug?.length == 2){
    return(
      <div className="flex flex-col m-20">
        <h1 className="text-3xl font-black">Shop Page</h1>
        <p>Category - {slug[0]}</p>
        <p>Product - {slug[1]}</p>
      </div>
    );
  }
    else   if (slug?.length == 3){
    return(
      <div className="flex flex-col m-20">
        <h1 className="text-3xl font-black">Shop Page</h1>
        <p>Category - {slug[0]}</p>
        <p>Product - {slug[1]}</p>
        <p>Variant - {slug[2]}</p>
      </div>
    );
  }
  return (
    <div className="flex flex-col m-20">
      <h1 className="text-3xl font-black">shop Page</h1>
      <p>ini main page dari shop {slug}</p>
    </div>
  );
}
