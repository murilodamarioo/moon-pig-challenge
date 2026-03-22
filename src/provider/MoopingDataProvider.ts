const BASE_URL = 'https://moonpig.github.io/tech-test-node-backend'

export const fetchRemoteData = async <T>(endpoint: string): Promise<T[]> => {
  const response = await fetch(`${BASE_URL}/${endpoint}.json`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json'
    }
  })

  if (!response.ok) {
    throw new Error(`Error: ${response.status}`)
  }

  const data: T[] = await response.json()

  return data
}