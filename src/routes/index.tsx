import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: App,
})

function App() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-slate-900">
      <h1 className="text-4xl font-bold text-white">Hello World</h1>
    </div>
  )
}

