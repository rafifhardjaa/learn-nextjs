import { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
//dynamic metadata
type Props = {
  params: Promise<{ noteId: string }>;
};

export  async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { noteId } = await params;
  return {
    title: `Note Detail Page - ${noteId}`,
    description: `ini adalah catatan dari Note Detail ${noteId}`,
  };
}

function getRandomInt(count : number) {
  return Math.floor(Math.random() * count) + 1;
}

export default async function Page({ params }: Props) {
  const { noteId } = await params;
  const num = parseInt(noteId)
  if (parseInt(noteId) > 100) {
    notFound();
  }
  if (isNaN(num)) {
    redirect("/notes");
  }

  const randomNum = getRandomInt(2);
  if(randomNum == 1){
    throw new Error("Failed to fetch data, random number can't be 1");
  }

  return (
    <div className="flex flex-col m-20">
      <h1 className="text-3xl font-black">Notes Detail Page</h1>
      <p>ini adalah catatan dari Note Detail {noteId}</p>
    </div>
  );
}
