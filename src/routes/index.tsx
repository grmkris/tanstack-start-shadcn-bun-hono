import { createFileRoute } from '@tanstack/react-router'
import { useState, useEffect } from 'react'

export const Route = createFileRoute('/')({
  component: Home,
})

function Home() {
  const [message, setMessage] = useState<string>('')
  const [users, setUsers] = useState<any[]>([])
  const [loading, setLoading] = useState(false)

  const fetchHello = async () => {
    setLoading(true)
    try {
      const response = await fetch('/api/hello')
      const data = await response.json()
      setMessage(data.message)
    } catch (error) {
      console.error('Error fetching hello:', error)
    } finally {
      setLoading(false)
    }
  }

  const fetchUsers = async () => {
    setLoading(true)
    try {
      const response = await fetch('/api/users')
      const data = await response.json()
      setUsers(data)
    } catch (error) {
      console.error('Error fetching users:', error)
    } finally {
      setLoading(false)
    }
  }

  const createUser = async () => {
    setLoading(true)
    try {
      const response = await fetch('/api/users', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: 'New User',
          email: 'newuser@example.com',
        }),
      })
      const data = await response.json()
      console.log('Created user:', data)
      await fetchUsers()
    } catch (error) {
      console.error('Error creating user:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchHello()
  }, [])

  return (
    <div style={{ padding: '32px', maxWidth: '800px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '32px', fontWeight: 'bold', marginBottom: '24px' }}>
        TanStack Start + Hono + Bun
      </h1>
      
      <div style={{ marginBottom: '32px' }}>
        <h2 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '8px' }}>
          API Response:
        </h2>
        <p style={{ color: '#374151' }}>{message || 'Loading...'}</p>
      </div>

      <div style={{ marginBottom: '32px', display: 'flex', gap: '16px' }}>
        <button
          onClick={fetchUsers}
          disabled={loading}
          style={{
            backgroundColor: '#3B82F6',
            color: 'white',
            padding: '8px 16px',
            border: 'none',
            borderRadius: '4px',
            cursor: loading ? 'not-allowed' : 'pointer',
            opacity: loading ? 0.5 : 1,
          }}
        >
          {loading ? 'Loading...' : 'Fetch Users'}
        </button>

        <button
          onClick={createUser}
          disabled={loading}
          style={{
            backgroundColor: '#10B981',
            color: 'white',
            padding: '8px 16px',
            border: 'none',
            borderRadius: '4px',
            cursor: loading ? 'not-allowed' : 'pointer',
            opacity: loading ? 0.5 : 1,
          }}
        >
          {loading ? 'Loading...' : 'Create User'}
        </button>
      </div>

      {users.length > 0 && (
        <div>
          <h2 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '8px' }}>
            Users:
          </h2>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {users.map((user) => (
              <li
                key={user.id}
                style={{
                  backgroundColor: '#F3F4F6',
                  padding: '12px',
                  borderRadius: '4px',
                  marginBottom: '8px',
                }}
              >
                <span style={{ fontWeight: '500' }}>{user.name}</span> - {user.email}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div style={{ marginTop: '48px', padding: '16px', backgroundColor: '#F9FAFB', borderRadius: '8px' }}>
        <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '8px' }}>
          API Endpoints:
        </h3>
        <ul style={{ listStyle: 'none', padding: 0, fontSize: '14px', fontFamily: 'monospace' }}>
          <li style={{ marginBottom: '4px' }}>GET /api/hello</li>
          <li style={{ marginBottom: '4px' }}>GET /api/users</li>
          <li style={{ marginBottom: '4px' }}>GET /api/users/:id</li>
          <li style={{ marginBottom: '4px' }}>POST /api/users</li>
          <li style={{ marginBottom: '4px' }}>GET /api/status</li>
        </ul>
      </div>
    </div>
  )
}