import { useEffect, useState } from 'react'

const API_URL = 'http://127.0.0.1:5000/api/users/random'

function App() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  const fetchUser = async () => {
    setLoading(true)

    try {
      const response = await fetch(API_URL)
      if (!response.ok) throw new Error('Failed to fetch user')
      setUser(await response.json())
    } catch (error) {
      console.error(error)
      setUser(null)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchUser()
  }, [])

  const fullName = user ? `${user.first_name} ${user.last_name}` : 'Loading user'
  const initials = user
    ? `${user.first_name?.[0] ?? ''}${user.last_name?.[0] ?? ''}`.toUpperCase()
    : '…'

  return (
    <main className="flex h-screen items-center justify-center overflow-hidden bg-[#f3f5f8] px-5 py-8 text-[#161d3d] sm:px-8">
      <section className="w-full max-w-215 rounded-[22px] border border-[#e7e9ef] bg-white px-8 py-7 shadow-[0_18px_45px_rgba(24,32,56,0.14)]">
        <header className="flex items-center justify-between border-b border-[#edf0f5] pb-5">
          <h1 className="text-[17px] font-bold text-[#172266]">
            Flask <span className="text-[#f4a900]">+</span> React Dashboard
          </h1>
          <div className="flex items-center gap-2 text-[11px] font-semibold text-[#258849]">
            <span className="h-2 w-2 rounded-full bg-[#35c86a]" />
            Connected (CORS OK)
          </div>
        </header>

        <div className="mt-5 rounded-[15px] bg-[#100ca1] px-8 py-6 text-white">
          <p className="text-[12px] font-bold tracking-[0.08em] text-[#f8bf26]">GET /API/DATA</p>
          <h2 className="mt-3 text-[27px] font-bold">Hello from Flask!</h2>
          <p className="mt-1 text-[13px] text-[#d5d6ff]">
            Fetched dynamically on load using React useEffect &amp; useState.
          </p>
        </div>

        <div className="mt-5 flex min-h-23 items-center rounded-[15px] border border-[#edf0f5] bg-[#fafafa] px-5">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#e8eaf0] text-[18px] font-bold text-[#18205d]">
            {initials}
          </div>
          <div className="ml-5 min-w-0">
            <h3 className="truncate text-[17px] font-bold text-[#151d4f]">{fullName}</h3>
            <p className="mt-1 text-[13px] text-[#8790a8]">
              {user ? `${user.gender}, ${user.age} years · ${user.country}, ${user.city}` : 'Loading random user…'}
            </p>
          </div>
          <span className="ml-auto whitespace-nowrap rounded-full border border-[#ffc66b] px-3 py-2 text-[11px] font-semibold text-[#f59b20]">
            Session Active
          </span>
        </div>

        <div className="mt-5 flex items-center gap-4">
          <code className="min-w-0 flex-1 truncate rounded-[10px] bg-[#f4f5f7] px-4 py-3 text-[12px] text-[#687b91]">
            {API_URL}
          </code>
          <button
            type="button"
            onClick={fetchUser}
            disabled={loading}
            className="rounded-[9px] bg-[#100ca1] px-5 py-3 text-[12px] font-bold text-white shadow-sm transition hover:bg-[#1913b8] disabled:cursor-wait disabled:opacity-70"
          >
            {loading ? 'Loading...' : 'Refresh Data'}
          </button>
        </div>
      </section>
    </main>
  )
}

export default App