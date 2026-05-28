import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [jokes, setJokes] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const getJokes = async () => {
      try {
        const response = await fetch("https://api.freeapi.app/api/v1/public/randomjokes")
        const data = await response.json()
        setJokes(data.data.data)
      } catch (error) {
        console.error('Error fetching jokes:', error)
      } finally {
        setLoading(false)
      }
    }
    getJokes()
  }, [])

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Header */}
      <header className="sticky top-0 z-10 backdrop-blur-md bg-white/80 border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-3">
            <div className="text-4xl">😂</div>
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                JokeMaster
              </h1>
              <p className="text-gray-600 text-sm">Random jokes to brighten your day</p>
            </div>
          </div>
        </div>
      </header>

      {/* Loading State */}
      {loading && (
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <div className="w-16 h-16 mb-4 mx-auto">
              <div className="animate-spin">
                <span className="text-6xl">🎭</span>
              </div>
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Loading jokes...</h2>
            <p className="text-gray-600">Getting ready to make you laugh!</p>
          </div>
        </div>
      )}

      {/* Jokes Grid */}
      {!loading && (
        <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {jokes.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-xl text-gray-600">No jokes found. Try refreshing!</p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {jokes.map((joke, index) => (
                  <div
                    key={joke.id}
                    className="group h-full animate-fadeIn"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <div className="relative h-full bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden">
                      {/* Gradient Background Corner */}
                      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-100 to-purple-100 rounded-bl-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                      {/* Card Content */}
                      <div className="relative p-6 h-full flex flex-col">
                        {/* Joke Index Badge */}
                        <div className="flex items-start justify-between mb-4">
                          <span className="inline-block px-3 py-1 bg-gradient-to-r from-blue-500 to-purple-500 text-white text-sm font-bold rounded-full">
                            #{index + 1}
                          </span>
                          <span className="text-2xl">🎪</span>
                        </div>

                        {/* Joke Content */}
                        <p className="text-gray-800 text-lg leading-relaxed mb-4 grow font-medium">
                          {joke.content}
                        </p>

                        {/* Footer with ID */}
                        <div className="mt-auto pt-4 border-t border-gray-100">
                          <p className="text-xs text-gray-500 font-mono">ID: {joke.id}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </main>
      )}

      {/* Footer */}
      <footer className="bg-white/50 backdrop-blur border-t border-gray-200 mt-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center">
          <p className="text-gray-600 mb-2">
            Made with <span className="text-red-500">❤️</span> and <span className="text-yellow-500">😄</span>
          </p>
          <p className="text-sm text-gray-500">Powered by Random Jokes API</p>
        </div>
      </footer>
    </div>
  )
}

export default App
