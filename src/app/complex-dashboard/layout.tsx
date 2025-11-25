export default function complexLayout({
  children,
  analytics,
  team,
}: {
  children: React.ReactNode;
  analytics: React.ReactNode;
  team: React.ReactNode;
}) {
  return (
    <>
      <div className="flex flex-col">
        <div className="flex">
          <div>{children}</div>
          <div>{analytics}</div>
          <div>{team}</div>
        </div>
      </div>
    </>
  );
}
