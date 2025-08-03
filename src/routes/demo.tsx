import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { client } from '../lib/api'

export const Route = createFileRoute('/demo')({
  component: Demo,
})

function Demo() {
  const [statusData, setStatusData] = useState<any>(null)
  const [userData, setUserData] = useState<any>(null)
  const [loading, setLoading] = useState(false)

  const fetchStatusWithClient = async () => {
    setLoading(true)
    try {
      const response = await client.api.status.$get()
      const data = await response.json()
      setStatusData(data)
    } catch (error) {
      console.error('Error fetching status:', error)
    } finally {
      setLoading(false)
    }
  }

  const fetchUserWithClient = async (id: string) => {
    setLoading(true)
    try {
      const response = await client.api.users[':id'].$get({
        param: { id },
      })
      const data = await response.json()
      setUserData(data)
    } catch (error) {
      console.error('Error fetching user:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ padding: '32px', maxWidth: '800px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '32px', fontWeight: 'bold', marginBottom: '24px' }}>
        Hono RPC Client Demo
      </h1>
      
      <div style={{ marginBottom: '32px' }}>
        <h2 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '16px' }}>
          Type-safe API calls with Hono Client
        </h2>
        
        <div style={{ display: 'flex', gap: '16px', marginBottom: '24px' }}>
          <button
            onClick={fetchStatusWithClient}
            disabled={loading}
            style={{
              backgroundColor: '#6366F1',
              color: 'white',
              padding: '8px 16px',
              border: 'none',
              borderRadius: '4px',
              cursor: loading ? 'not-allowed' : 'pointer',
              opacity: loading ? 0.5 : 1,
            }}
          >
            {loading ? 'Loading...' : 'Fetch Status'}
          </button>

          <button
            onClick={() => fetchUserWithClient('1')}
            disabled={loading}
            style={{
              backgroundColor: '#8B5CF6',
              color: 'white',
              padding: '8px 16px',
              border: 'none',
              borderRadius: '4px',
              cursor: loading ? 'not-allowed' : 'pointer',
              opacity: loading ? 0.5 : 1,
            }}
          >
            {loading ? 'Loading...' : 'Fetch User 1'}
          </button>
        </div>

        {statusData && (
          <div style={{ marginBottom: '24px', padding: '16px', backgroundColor: '#F3F4F6', borderRadius: '8px' }}>
            <h3 style={{ fontWeight: '600', marginBottom: '8px' }}>Status Response:</h3>
            <pre style={{ fontFamily: 'monospace', fontSize: '14px' }}>
              {JSON.stringify(statusData, null, 2)}
            </pre>
          </div>
        )}

        {userData && (
          <div style={{ padding: '16px', backgroundColor: '#F3F4F6', borderRadius: '8px' }}>
            <h3 style={{ fontWeight: '600', marginBottom: '8px' }}>User Response:</h3>
            <pre style={{ fontFamily: 'monospace', fontSize: '14px' }}>
              {JSON.stringify(userData, null, 2)}
            </pre>
          </div>
        )}
      </div>

      <div style={{ padding: '16px', backgroundColor: '#EFF6FF', borderRadius: '8px' }}>
        <p style={{ fontSize: '14px', color: '#1E40AF' }}>
          ℹ️ This demo shows how to use the Hono RPC client for type-safe API calls. 
          The client is automatically typed based on your Hono app routes.
        </p>
      </div>
    </div>
  )
}