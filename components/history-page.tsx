"use client"

import { ChevronLeft, Clock, Trash2, Calendar, BarChart3 } from "lucide-react"
import { useState } from "react"

interface HistoryPageProps {
  viewingHistory: any[]
  onVideoClick: (video: any) => void
  onBack: () => void
  onClearHistory: () => void
}

export function HistoryPage({ viewingHistory, onVideoClick, onBack, onClearHistory }: HistoryPageProps) {
  const [showClearConfirm, setShowClearConfirm] = useState(false)

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffTime = Math.abs(now.getTime() - date.getTime())
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))

    if (diffDays === 1) return "Today"
    if (diffDays === 2) return "Yesterday"
    if (diffDays <= 7) return `${diffDays - 1} days ago`
    return date.toLocaleDateString()
  }

  const formatWatchTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60)
    const remainingSeconds = seconds % 60
    return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`
  }

  const groupedHistory = viewingHistory.reduce((groups: any, video) => {
    const date = formatDate(video.watchedAt)
    if (!groups[date]) groups[date] = []
    groups[date].push(video)
    return groups
  }, {})

  const totalWatchTime = viewingHistory.reduce((total, video) => total + (video.watchDuration || 0), 0)
  const avgWatchTime = viewingHistory.length > 0 ? Math.round(totalWatchTime / viewingHistory.length) : 0

  return (
    <div className="p-4 md:p-8">
      <button
        onClick={onBack}
        className="flex items-center text-gray-400 hover:text-red-500 mb-6 transition-colors duration-200"
      >
        <ChevronLeft size={20} className="mr-2" /> Back to Home
      </button>

      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Watch History</h1>
          <p className="text-gray-400">Your recently watched videos and viewing statistics</p>
        </div>
        {viewingHistory.length > 0 && (
          <button
            onClick={() => setShowClearConfirm(true)}
            className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-colors duration-200"
          >
            <Trash2 size={16} />
            Clear History
          </button>
        )}
      </div>

      {/* Statistics */}
      {viewingHistory.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4 flex items-center gap-4">
            <div className="bg-red-600 p-3 rounded-full">
              <BarChart3 className="text-white" size={20} />
            </div>
            <div>
              <h3 className="text-white font-semibold">Videos Watched</h3>
              <p className="text-2xl font-bold text-red-400">{viewingHistory.length}</p>
              <p className="text-gray-400 text-sm">Total videos</p>
            </div>
          </div>
          <div className="bg-gray-800 rounded-xl p-4 flex items-center gap-4">
            <div className="bg-red-600 p-3 rounded-full">
              <Clock className="text-white" size={20} />
            </div>
            <div>
              <h3 className="text-white font-semibold">Total Watch Time</h3>
              <p className="text-2xl font-bold text-red-400">{formatWatchTime(totalWatchTime)}</p>
              <p className="text-gray-400 text-sm">Hours:Minutes</p>
            </div>
          </div>
          <div className="bg-gray-800 rounded-xl p-4 flex items-center gap-4">
            <div className="bg-red-600 p-3 rounded-full">
              <Calendar className="text-white" size={20} />
            </div>
            <div>
              <h3 className="text-white font-semibold">Average Watch Time</h3>
              <p className="text-2xl font-bold text-red-400">{formatWatchTime(avgWatchTime)}</p>
              <p className="text-gray-400 text-sm">Per video</p>
            </div>
          </div>
        </div>
      )}

      {/* History List */}
      {viewingHistory.length > 0 ? (
        <div className="space-y-6">
          {Object.entries(groupedHistory).map(([date, videos]: [string, any]) => (
            <div key={date}>
              <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <Calendar size={18} className="text-red-400" />
                {date}
              </h2>
              <div className="grid gap-4">
                {videos.map((video: any) => (
                  <div
                    key={`${video.id}-${video.watchedAt}`}
                    className="bg-gray-800 rounded-xl p-4 flex gap-4 cursor-pointer hover:bg-gray-700 transition-colors duration-200"
                    onClick={() => onVideoClick(video)}
                  >
                    <div className="relative">
                      <img
                        src={video.thumbnail || "/placeholder.svg"}
                        alt={video.title}
                        className="w-32 h-20 object-cover rounded-lg"
                      />
                      <div className="absolute bottom-1 right-1 bg-black bg-opacity-75 text-white text-xs px-1 rounded">
                        {formatWatchTime(video.watchDuration || 0)}
                      </div>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-white font-medium mb-1 line-clamp-2">{video.title}</h3>
                      <p className="text-gray-400 text-sm mb-1">{video.channel}</p>
                      <p className="text-gray-500 text-sm">
                        {video.views} • {video.uploadTime}
                      </p>
                      <div className="flex items-center gap-2 mt-2">
                        <span className="text-xs bg-gray-700 text-gray-300 px-2 py-1 rounded">{video.genre}</span>
                        <span className="text-xs text-gray-500">
                          Watched{" "}
                          {new Date(video.watchedAt).toLocaleTimeString([], {
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <Clock className="h-16 w-16 text-gray-600 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-white mb-2">No Watch History</h3>
          <p className="text-gray-400 mb-4">Start watching videos to see your history here!</p>
          <button
            onClick={onBack}
            className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-full transition-colors duration-200"
          >
            Explore Videos
          </button>
        </div>
      )}

      {/* Clear History Confirmation Modal */}
      {showClearConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-gray-800 rounded-xl p-6 max-w-md mx-4">
            <h3 className="text-xl font-bold text-white mb-4">Clear Watch History?</h3>
            <p className="text-gray-300 mb-6">
              This will permanently delete your entire watch history. This action cannot be undone.
            </p>
            <div className="flex gap-4">
              <button
                onClick={() => setShowClearConfirm(false)}
                className="flex-1 bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded-lg transition-colors duration-200"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  onClearHistory()
                  setShowClearConfirm(false)
                }}
                className="flex-1 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-colors duration-200"
              >
                Clear History
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
