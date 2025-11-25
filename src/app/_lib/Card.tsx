export default function Card({children}: {children: React.ReactNode}) {
  return <div className="p-40 shadow-lg m-5 bg-indigo-200 rounded-lg">{children}</div>
}