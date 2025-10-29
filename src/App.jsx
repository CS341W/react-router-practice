import "./App.css"

function App() {
  return (
    <div className="min-h-screen items-center justify-center p-8">
      <h1 className="text-4xl font-bold mb-4">Welcome to React Router Demo</h1>
      <p className="text-lg">
        This is a simple React application demonstrating the use of React Router
        for client-side routing.
      </p>
      <div className="bg-yellow-100 w-xl border-l-4 border-yellow-500 text-yellow-700 p-4 mt-4 rounded">
        <div className="flex">
          <span className="text-2xl">⚠️</span>
          <div className="ml-3">
            <p className="text-sm font-medium">
              IMPORTANT: You will need to install react-router-dom and import
              its hooks to use this demo.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
