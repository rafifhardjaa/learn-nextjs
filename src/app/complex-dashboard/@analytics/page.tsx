import Card from '@/app/_lib/Card'
export default async function analyticsPage () {
  await new Promise((resolve) => setTimeout(resolve, 2000))
  return <Card>Analytics Page</Card>
}