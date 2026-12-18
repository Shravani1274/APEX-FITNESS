import { useCallback, useEffect, useState } from 'react'
import { apiRequest } from '../api'

export function useDemoRecords(name) {
  const [records, setRecords] = useState([])
  const [loadState, setLoadState] = useState({ loading: true, error: '' })

  useEffect(() => {
    let active = true
    const endpoint = name.startsWith('public/')
      ? `/api/${name}`
      : `/api/gym/${encodeURIComponent(name)}`
    apiRequest(endpoint)
      .then(result => {
        if (!Array.isArray(result.records)) throw new Error('The API response did not include a records array.')
        const normalized = result.records.map(record => ({
          ...record,
          ...(typeof record.status === 'string' ? { status: record.status.replaceAll('_', ' ').replace(/\b\w/g, character => character.toUpperCase()) } : {}),
        }))
        if (active) {
          setRecords(normalized)
          setLoadState({ loading: false, error: '' })
        }
      })
      .catch(error => { if (active) { setRecords([]); setLoadState({ loading: false, error: error.message }) } })
    return () => { active = false }
  }, [name])

  // Keep the existing setter contract for the current screens while records
  // are fetched from the authenticated API.
  return [records, useCallback(next => setRecords(next), []), loadState]
}
