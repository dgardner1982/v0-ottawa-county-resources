'use client'

import { useEffect, useState } from 'react'

export function SpamGuardFields() {
  const [startedAt, setStartedAt] = useState('')

  useEffect(() => {
    setStartedAt(String(Date.now()))
  }, [])

  return (
    <>
      <input type="hidden" name="form_started_at" value={startedAt} readOnly />
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Leave this field empty
          <input type="text" name="company_website" tabIndex={-1} autoComplete="off" defaultValue="" />
        </label>
      </div>
    </>
  )
}
