export default function page() {
  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <h1 className="text-5xl font-bold">Login</h1>
      <p className="mt-4">Welcome back! Please log in to your account.</p>
      <p className="mt-2">Dont have an account? <a href="/register" className="text-blue-500">Sign up</a></p>
    </div>
  )
}