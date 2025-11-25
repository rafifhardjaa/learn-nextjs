import Card from '@/app/_lib/Card'
export default async function defaultPage () {
  await new Promise((resolve) => setTimeout(resolve, 2000))
  return <Card>Default complex Dashboard Page</Card>
}