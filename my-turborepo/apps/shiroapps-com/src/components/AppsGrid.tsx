'use client'

import { useState } from 'react'
import { CATALOG_APPS, type CatalogApp } from '@/lib/catalog'

const STATUS_STYLES: Record<CatalogApp['status'], string> = {
  Live: 'bg-secondary text-white',
  Launching: 'bg-primary/10 text-primary',
  'In Development': 'bg-gray-100 text-gray-500',
}

const TABS = ['All Apps', 'HR / Recruiting', 'Marketing', 'Learning', 'Creative AI', 'Developer Tools', 'Business Tools', 'Legal']

export default function AppsGrid() {
  const [activeTab, setActiveTab] = useState('All Apps')

  const filteredApps = activeTab === 'All Apps' ? CATALOG_APPS : CATALOG_APPS.filter((a) => a.tag === activeTab)

  return (
    <div>
      <div className="flex gap-2.5 justify-center flex-wrap mb-10">
        {TABS.map((t) => (
          <button
            key={t}
            onClick={() => setActiveTab(t)}
            className={`px-4 py-1.5 rounded-full border text-sm font-semibold transition-colors ${
              activeTab === t
                ? 'border-primary bg-primary/10 text-primary'
                : 'border-gray-300 text-gray-600 hover:border-gray-400'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredApps.map((app) => {
          const card = (
            <div
              className={`bg-white border border-gray-200 rounded-lg p-6 h-full transition-shadow ${
                app.status === 'Live' ? 'hover:shadow-md' : 'opacity-70'
              }`}
            >
              <div className="flex justify-between items-start mb-2.5">
                <span className="text-sm font-bold text-secondary">{app.name}</span>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${STATUS_STYLES[app.status]}`}>
                  {app.status}
                </span>
              </div>
              <p className="text-xs text-gray-500 mb-3 leading-relaxed">{app.desc}</p>
              <span className="text-[10px] font-semibold text-primary tracking-wide">{app.tag}</span>
            </div>
          )
          return app.external ? (
            <a key={app.name} href={app.href} target="_blank" rel="noopener noreferrer">
              {card}
            </a>
          ) : (
            <a key={app.name} href={app.href}>
              {card}
            </a>
          )
        })}
        <div className="border-2 border-dashed border-gray-200 rounded-lg p-6 flex items-center justify-center opacity-50">
          <span className="text-xs text-gray-400 text-center">
            More apps coming soon
            <br />
            from across our companies
          </span>
        </div>
      </div>
    </div>
  )
}
