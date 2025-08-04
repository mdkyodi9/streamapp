"use client"

import { ChevronLeft, Clock, TrendingUp, Users, Tag } from "lucide-react"

interface RecommendationsPageProps {
  recommendations: any[]
  viewingHistory: any[]
  userPreferences: any
  onVideoClick: (video: any) => void
  onBack: () => void
}

export function RecommendationsPage({
  recommendations,
  viewingHistory,
  userPreferences,
  onVideoClick,
  onBack,
}: RecommendationsPageProps) {
  const RecommendationCard = ({ video }: { video: any }) => (
    <div
      className="bg-gray-800 rounded-2xl shadow-lg cursor-pointer transform hover:scale-105 transition-transform duration-300 relative"
      onClick={() => onVideoClick(video)}
    >
      <div className="absolute top-2 left-2 z-10">
        <span className="bg-purple-600 text-white text-xs px-2 py-1 rounded-full font-medium">
          {video.recommendationReason}
        </span>
      </div>
      <div className="relative overflow-hidden rounded-t-2xl pt-[56.25%]">
        <img
          src={video.thumbnail || "/placeholder.svg"}
          alt={video.title}
          className="absolute top-0 left-0 w-full h-full object-cover"
        />
      </div>
      <div className="p-4 flex gap-4">
        <img src={video.channelLogo || "/placeholder.svg"} alt={video.channel} className="w-10 h-10 rounded-full" />
        <div className="flex-1">
          <h4 className="text-md font-bold text-white leading-tight mb-1">{video.title}</h4>
          <p className="text-sm text-gray-400">{video.channel}</p>
          <p className="text-sm text-gray-500">
            {video.views} • {video.uploadTime}
          </p>
          <div className="flex items-center gap-2 mt-2">
            <span className="text-xs bg-gray-700 text-gray-300 px-2 py-1 rounded">{video.genre}</span>
            <span className="text-xs bg-gray-700 text-gray-300 px-2 py-1 rounded">{video.category}</span>
          </div>
        </div>
      </div>
    </div>
  )

  const InsightCard = ({ icon: Icon, title, value, description }: any) => (
    <div className="bg-gray-800 rounded-xl p-4 flex items-center gap-4">
      <div className="bg-purple-600 p-3 rounded-full">
        <Icon className="text-white" size={20} />
      </div>
      <div>
        <h3 className="text-white font-semibold">{title}</h3>
        <p className="text-2xl font-bold text-purple-400">{value}</p>
        <p className="text-gray-400 text-sm">{description}</p>
      </div>
    </div>
  )

  const totalWatchTime = Object.values(userPreferences.watchTime).reduce((sum: number, time: any) => sum + time, 0)
  const avgWatchTime = viewingHistory.length > 0 ? Math.round(totalWatchTime / viewingHistory.length) : 0

  return (
    <div className="p-4 md:p-8">
      <button
        onClick={onBack}
        className="flex items-center text-gray-400 hover:text-purple-500 mb-6 transition-colors duration-200"
      >
        <ChevronLeft size={20} className="mr-2" /> Back to Home
      </button>

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Recommended for You</h1>
        <p className="text-gray-400">Personalized recommendations based on your viewing history and preferences</p>
      </div>

      {/* User Insights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <InsightCard
          icon={Clock}
          title="Total Watch Time"
          value={`${Math.round(totalWatchTime / 60)}m`}
          description="Minutes watched"
        />
        <InsightCard
          icon={TrendingUp}
          title="Videos Watched"
          value={viewingHistory.length}
          description="Total videos"
        />
        <InsightCard
          icon={Users}
          title="Favorite Channels"
          value={userPreferences.favoriteChannels.length}
          description="Channels you follow"
        />
      </div>

      {/* Favorite Genres */}
      {userPreferences.favoriteGenres.length > 0 && (
        <div className="mb-8">
          <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
            <Tag className="text-purple-400" size={20} />
            Your Favorite Genres
          </h2>
          <div className="flex flex-wrap gap-2">
            {userPreferences.favoriteGenres.map((genre: string) => (
              <span
                key={genre}
                className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-2 rounded-full font-medium"
              >
                {genre}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Recommendations Grid */}
      {recommendations.length > 0 ? (
        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {recommendations.map((video) => (
            <RecommendationCard key={video.id} video={video} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <TrendingUp className="h-16 w-16 text-gray-600 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-white mb-2">No Recommendations Yet</h3>
          <p className="text-gray-400 mb-4">
            Watch a few videos to get personalized recommendations tailored just for you!
          </p>
          <button
            onClick={onBack}
            className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-full transition-colors duration-200"
          >
            Explore Videos
          </button>
        </div>
      )}

      {/* Recommendation Explanation */}
      {recommendations.length > 0 && (
        <div className="mt-12 bg-gray-800 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4">How We Recommend Videos</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-300">
            <div>
              <h4 className="font-medium text-white mb-2">Based on Your Viewing History</h4>
              <p>We analyze the genres, channels, and content you've watched to find similar videos.</p>
            </div>
            <div>
              <h4 className="font-medium text-white mb-2">Popular Content</h4>
              <p>We also include trending videos that are popular with users who have similar interests.</p>
            </div>
            <div>
              <h4 className="font-medium text-white mb-2">Channel Preferences</h4>
              <p>Videos from channels you've watched before are prioritized in your recommendations.</p>
            </div>
            <div>
              <h4 className="font-medium text-white mb-2">Content Tags</h4>
              <p>We match videos with similar themes and topics to what you've enjoyed.</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
