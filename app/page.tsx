'use client'

import { useState, useEffect } from 'react'
import { format } from 'date-fns'
import { fr } from 'date-fns/locale'

interface Video {
  id: string
  title: string
  thumbnail: string
  channel: string
  duration: string
  publishedAt: string
  views?: string
}

interface ProcessedVideo extends Video {
  status: 'pending' | 'processing' | 'completed' | 'error'
  tiktokUrl?: string
  processedAt?: string
  hooks: string[]
}

export default function Home() {
  const [videos, setVideos] = useState<Video[]>([])
  const [processedVideos, setProcessedVideos] = useState<ProcessedVideo[]>([])
  const [isScanning, setIsScanning] = useState(false)
  const [autoPost, setAutoPost] = useState(false)
  const [searchQuery, setSearchQuery] = useState('police chase')
  const [loading, setLoading] = useState(false)

  const scanYouTube = async () => {
    setIsScanning(true)
    setLoading(true)
    try {
      const response = await fetch('/api/scan-youtube', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: searchQuery })
      })
      const data = await response.json()
      setVideos(data.videos || [])
    } catch (error) {
      console.error('Erreur lors du scan:', error)
    }
    setIsScanning(false)
    setLoading(false)
  }

  const processVideo = async (video: Video) => {
    const newProcessed: ProcessedVideo = {
      ...video,
      status: 'processing',
      hooks: generateHooks()
    }

    setProcessedVideos(prev => [...prev, newProcessed])

    try {
      const response = await fetch('/api/process-video', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ video, hooks: newProcessed.hooks })
      })
      const data = await response.json()

      setProcessedVideos(prev =>
        prev.map(v =>
          v.id === video.id
            ? {
                ...v,
                status: 'completed',
                tiktokUrl: data.tiktokUrl,
                processedAt: new Date().toISOString()
              }
            : v
        )
      )
    } catch (error) {
      setProcessedVideos(prev =>
        prev.map(v => v.id === video.id ? { ...v, status: 'error' } : v)
      )
    }
  }

  const generateHooks = (): string[] => {
    const hooks = [
      "🚨 POURSUITE INCROYABLE!",
      "😱 VOUS N'ALLEZ PAS Y CROIRE!",
      "🔥 COURSE-POURSUITE ÉPIQUE",
      "⚡ ACTION INTENSE!",
      "💥 REGARDEZ JUSQU'À LA FIN!",
      "🚔 LA POLICE EN ACTION",
      "😮 MOMENT CHOQUANT",
      "🎬 SCÈNE DE FILM EN VRAI",
      "⭐ POURSUITE LÉGENDAIRE",
      "🤯 INCROYABLE MAIS VRAI!"
    ]

    const selected: string[] = []
    for (let i = 0; i < 3; i++) {
      const random = hooks[Math.floor(Math.random() * hooks.length)]
      if (!selected.includes(random)) {
        selected.push(random)
      }
    }
    return selected
  }

  useEffect(() => {
    if (autoPost && videos.length > 0) {
      const interval = setInterval(() => {
        const unprocessed = videos.filter(
          v => !processedVideos.find(p => p.id === v.id)
        )
        if (unprocessed.length > 0) {
          processVideo(unprocessed[0])
        }
      }, 10000)

      return () => clearInterval(interval)
    }
  }, [autoPost, videos, processedVideos])

  return (
    <div className="min-h-screen p-8">
      <div className="max-w-7xl mx-auto">
        <header className="mb-12 text-center">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
            🚔 Agent TikTok Automatique
          </h1>
          <p className="text-xl text-gray-400">
            Poursuites Policières YouTube → TikTok
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div className="bg-gray-800 rounded-2xl p-6 shadow-2xl">
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <span>🔍</span> Scanner YouTube
            </h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Recherche</label>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full px-4 py-2 bg-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="police chase, course poursuite..."
                />
              </div>

              <button
                onClick={scanYouTube}
                disabled={isScanning}
                className="w-full py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 rounded-lg font-semibold transition-colors"
              >
                {isScanning ? '⏳ Scan en cours...' : '🚀 Scanner YouTube'}
              </button>

              <div className="flex items-center gap-3 pt-4 border-t border-gray-700">
                <input
                  type="checkbox"
                  id="autopost"
                  checked={autoPost}
                  onChange={(e) => setAutoPost(e.target.checked)}
                  className="w-5 h-5"
                />
                <label htmlFor="autopost" className="cursor-pointer">
                  ⚡ Mode automatique (post toutes les 10s)
                </label>
              </div>
            </div>

            <div className="mt-6 p-4 bg-gray-700 rounded-lg">
              <h3 className="font-semibold mb-2">📊 Statistiques</h3>
              <div className="space-y-1 text-sm">
                <p>Vidéos trouvées: <span className="font-bold text-blue-400">{videos.length}</span></p>
                <p>Vidéos traitées: <span className="font-bold text-green-400">{processedVideos.filter(v => v.status === 'completed').length}</span></p>
                <p>En cours: <span className="font-bold text-yellow-400">{processedVideos.filter(v => v.status === 'processing').length}</span></p>
              </div>
            </div>
          </div>

          <div className="bg-gray-800 rounded-2xl p-6 shadow-2xl">
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <span>📹</span> Vidéos Disponibles
            </h2>

            <div className="space-y-3 max-h-[500px] overflow-y-auto">
              {loading && (
                <div className="text-center py-8 text-gray-400">
                  Chargement des vidéos...
                </div>
              )}

              {!loading && videos.length === 0 && (
                <div className="text-center py-8 text-gray-400">
                  Aucune vidéo trouvée. Lancez un scan!
                </div>
              )}

              {videos.map((video) => {
                const processed = processedVideos.find(v => v.id === video.id)

                return (
                  <div key={video.id} className="bg-gray-700 rounded-lg p-4 hover:bg-gray-600 transition-colors">
                    <div className="flex gap-3">
                      <img
                        src={video.thumbnail}
                        alt={video.title}
                        className="w-32 h-20 object-cover rounded"
                      />
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-sm mb-1 truncate">
                          {video.title}
                        </h3>
                        <p className="text-xs text-gray-400 mb-2">
                          {video.channel} • {video.duration}
                        </p>

                        {!processed && (
                          <button
                            onClick={() => processVideo(video)}
                            className="px-3 py-1 bg-purple-600 hover:bg-purple-700 rounded text-xs font-semibold transition-colors"
                          >
                            📤 Poster sur TikTok
                          </button>
                        )}

                        {processed && (
                          <div className="text-xs">
                            {processed.status === 'processing' && (
                              <span className="text-yellow-400">⏳ En cours...</span>
                            )}
                            {processed.status === 'completed' && (
                              <span className="text-green-400">✅ Posté!</span>
                            )}
                            {processed.status === 'error' && (
                              <span className="text-red-400">❌ Erreur</span>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        <div className="bg-gray-800 rounded-2xl p-6 shadow-2xl">
          <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
            <span>✨</span> Vidéos Postées sur TikTok
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {processedVideos.filter(v => v.status === 'completed').length === 0 && (
              <div className="col-span-full text-center py-8 text-gray-400">
                Aucune vidéo postée pour le moment
              </div>
            )}

            {processedVideos.filter(v => v.status === 'completed').map((video) => (
              <div key={video.id} className="bg-gray-700 rounded-lg p-4">
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="w-full h-40 object-cover rounded mb-3"
                />
                <h3 className="font-semibold text-sm mb-2 line-clamp-2">
                  {video.title}
                </h3>

                <div className="space-y-2 mb-3">
                  <p className="text-xs text-gray-400">Hooks utilisés:</p>
                  {video.hooks.map((hook, idx) => (
                    <div key={idx} className="text-xs bg-gray-600 px-2 py-1 rounded">
                      {hook}
                    </div>
                  ))}
                </div>

                <div className="text-xs text-gray-400 mb-2">
                  Posté le {video.processedAt && format(new Date(video.processedAt), 'dd MMM yyyy HH:mm', { locale: fr })}
                </div>

                {video.tiktokUrl && (
                  <a
                    href={video.tiktokUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-center py-2 bg-pink-600 hover:bg-pink-700 rounded text-xs font-semibold transition-colors"
                  >
                    🎵 Voir sur TikTok
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
