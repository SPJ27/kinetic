'use client'

import { useState, useTransition } from 'react'
import { addDomain } from '@/actions/domains'

type DomainsProps = {
  projectId: string
  domains: { id: string; domain: string }[]
}

const Domains = ({ projectId, domains }: DomainsProps) => {
  const [domain, setDomain] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [isPending, startTransition] = useTransition()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    startTransition(async () => {
      const res = await addDomain(domain, projectId)
    })
  }

  return (
    <div className="mt-8 mb-6 divide-y divide-neutral-100 rounded-xs border border-neutral-200/60 bg-white">
      <p className="px-4 py-3 text-sm font-medium text-neutral-900">Domains</p>

      {domains.map((domain) => (
        <div key={domain.id} className="flex items-center justify-between gap-4 px-4 py-3 text-sm">
          <span className="truncate font-mono text-xs text-neutral-500">{domain.domain}</span>
        </div>
      ))}

      <form onSubmit={handleSubmit} className="px-4 py-3">
        <div className="flex gap-2">
          <input
            type="text"
            value={domain}
            onChange={(e) => setDomain(e.target.value)}
            placeholder="example.com"
            aria-label="New domain"
            disabled={isPending}
            className="min-w-0 flex-1 rounded-sm border border-neutral-200 px-2.5 py-1 font-mono text-xs text-neutral-900 outline-none placeholder:text-neutral-400 focus:border-neutral-400 disabled:opacity-60"
          />
          <button
            type="submit"
            disabled={isPending || !domain.trim()}
            className="rounded-md bg-neutral-800/90 px-3 py-1 text-xs tracking-wider text-white hover:bg-neutral-900 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isPending ? 'Adding…' : 'Add'}
          </button>
        </div>
        {error && (
          <p role="alert" className="mt-1.5 text-xs text-red-600">
            {error}
          </p>
        )}
      </form>
    </div>
  )
}

export default Domains