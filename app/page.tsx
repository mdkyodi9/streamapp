"use client"

import { RecommendationsPage } from "@/components/recommendations-page"
import { HistoryPage } from "@/components/history-page"
import React from "react"
import { useState } from "react"
import {
  Menu,
  Search,
  User,
  Bell,
  Settings,
  Home,
  TrendingUp,
  History,
  Library,
  Heart,
  Share2,
  ThumbsUp,
  ThumbsDown,
  Sun,
  Moon,
  ChevronLeft,
  PlayCircle,
} from "lucide-react"

// === Placeholders and Mock Data ===
const MOCK_VIDEOS = [
  {
    id: "video1",
    title: "The Conjuring: Last Rites | Official Teaser",
    thumbnail: "https://img.youtube.com/vi/FSAz556s0fM/maxresdefault.jpg",
    channel: "Horror Flicks",
    channelLogo: "https://placehold.co/50x50/B80000/fff?text=CH",
    views: "12M views",
    uploadTime: "1 day ago",
    url: "https://www.youtube.com/embed/FSAz556s0fM",
    description: "The terrifying saga continues...",
    genre: "Horror",
    category: "Movie Trailers",
    duration: 180,
    tags: ["horror", "thriller", "supernatural", "movie trailer"],
  },
  {
    id: "video2",
    title: "Frankenstein | Guillermo del Toro | Official Teaser | Netflix",
    thumbnail: "https://img.youtube.com/vi/x--N03NO130/maxresdefault.jpg",
    channel: "Netflix Official",
    channelLogo: "https://placehold.co/50x50/FF0000/fff?text=N",
    views: "25M views",
    uploadTime: "3 weeks ago",
    url: "https://www.youtube.com/embed/x--N03NO130",
    description: "Guillermo del Toro reimagines a classic tale of a man-made monster.",
    genre: "Horror",
    category: "Netflix Originals",
    duration: 210,
    tags: ["horror", "classic", "netflix", "del toro", "monster"],
  },
  {
    id: "video7",
    title: "ONE PIECE: Season 2 | Special Announcement | Netflix",
    thumbnail: "https://img.youtube.com/vi/jWIW8A0G99Y/maxresdefault.jpg",
    channel: "Netflix Official",
    channelLogo: "https://placehold.co/50x50/E50914/fff?text=N",
    views: "5M views",
    uploadTime: "1 week ago",
    url: "https://www.youtube.com/embed/jWIW8A0G99Y",
    description: "A special announcement for the second season of the live-action One Piece series.",
    genre: "Adventure",
    category: "Anime Adaptations",
    duration: 120,
    tags: ["anime", "adventure", "netflix", "one piece", "live action"],
  },
  {
    id: "video8",
    title: "Percy Jackson and the Olympians | Season 2 Official Teaser | Disney+",
    thumbnail: "https://img.youtube.com/vi/82xS4goDWZY/maxresdefault.jpg",
    channel: "Disney+",
    channelLogo: "https://placehold.co/50x50/0073B4/fff?text=D+",
    views: "1.5M views",
    uploadTime: "2 weeks ago",
    url: "https://www.youtube.com/embed/82xS4goDWZY",
    description: "A look at the upcoming second season of Percy Jackson and the Olympians.",
    genre: "Fantasy",
    category: "Disney+ Originals",
    duration: 150,
    tags: ["fantasy", "mythology", "disney", "percy jackson", "adventure"],
  },
  {
    id: "video9",
    title: "Wednesday: Season 2 | Official Trailer | Netflix",
    thumbnail: "https://img.youtube.com/vi/03u4xyj0TH4/maxresdefault.jpg",
    channel: "Netflix Official",
    channelLogo: "https://placehold.co/50x50/FF0000/fff?text=N",
    views: "3M views",
    uploadTime: "3 days ago",
    url: "https://www.youtube.com/embed/03u4xyj0TH4",
    description:
      "The official trailer for Wednesday, Season 2, revealing what's next for the students of Nevermore Academy.",
    genre: "Comedy",
    category: "Netflix Originals",
    duration: 165,
    tags: ["comedy", "dark comedy", "netflix", "wednesday", "supernatural"],
  },
  {
    id: "video10",
    title: "Tron: Ares | Official Trailer",
    thumbnail: "https://img.youtube.com/vi/YShVEXb7-ic/maxresdefault.jpg",
    channel: "Disney",
    channelLogo: "https://placehold.co/50x50/0073B4/fff?text=D",
    views: "4M views",
    uploadTime: "1 day ago",
    url: "https://www.youtube.com/embed/YShVEXb7-ic",
    description: "Jared Leto stars in the new chapter of the Tron saga.",
    genre: "Sci-Fi",
    category: "Movie Trailers",
    duration: 195,
    tags: ["sci-fi", "action", "disney", "tron", "jared leto"],
  },
  {
    id: "video11",
    title: "Alien: Earth | Official Trailer 2: Greener World | FX",
    thumbnail: "https://img.youtube.com/vi/FqIi3N9dusk/maxresdefault.jpg",
    channel: "FX Networks",
    channelLogo: "https://placehold.co/50x50/B50000/fff?text=FX",
    views: "800K views",
    uploadTime: "1 day ago",
    url: "https://www.youtube.com/embed/FqIi3N9dusk",
    description: "The official trailer for Alien: Earth, a new series from FX.",
    genre: "Sci-Fi",
    category: "TV Series",
    duration: 175,
    tags: ["sci-fi", "horror", "alien", "fx", "series"],
  },
  {
    id: "video12",
    title: "DEVOTION - Official Trailer (HD)",
    thumbnail: "https://img.youtube.com/vi/NCDEGP6VjYY/maxresdefault.jpg",
    channel: "Sony Pictures Entertainment",
    channelLogo: "https://placehold.co/50x50/333/fff?text=SP",
    views: "5M views",
    uploadTime: "3 weeks ago",
    url: "https://www.youtube.com/embed/NCDEGP6VjYY",
    description:
      'A trailer for the movie "Devotion," an air war epic based on the true story of two U.S. Navy fighter pilots.',
    genre: "Drama",
    category: "War Films",
    duration: 200,
    tags: ["drama", "war", "true story", "military", "action"],
  },
]

const MOCK_COMMENTS = [
  {
    id: "c1",
    author: "User1",
    text: "This video is amazing! The acting is so intense.",
    time: "2 hours ago",
    avatar: "https://placehold.co/40x40/567/fff?text=U1",
    likes: 12,
    replies: [
      {
        id: "r1",
        author: "User2",
        text: "I agree, it gave me chills!",
        time: "1 hour ago",
        avatar: "https://placehold.co/40x40/789/fff?text=U2",
      },
    ],
  },
  {
    id: "c2",
    author: "MovieFan",
    text: "Can't wait for the movie to come out!",
    time: "5 hours ago",
    avatar: "https://placehold.co/40x40/345/fff?text=MF",
    likes: 5,
    replies: [],
  },
]

// Reusable IconButton component
const IconButton = ({
  children,
  onClick,
  label,
}: { children: React.ReactNode; onClick?: () => void; label: string }) => (
  <button
    onClick={onClick}
    aria-label={label}
    className="p-2 rounded-full transition-colors duration-200 hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-red-500"
  >
    {children}
  </button>
)

// === Header Component ===
const Header = ({
  onMenuClick,
  onSearch,
  onToggleDarkMode,
  isDarkMode,
}: {
  onMenuClick: () => void
  onSearch: (query: string) => void
  onToggleDarkMode: () => void
  isDarkMode: boolean
}) => {
  const [query, setQuery] = useState("")

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    onSearch(query)
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between p-4 bg-gray-900 border-b border-gray-800 transition-colors duration-300">
      <div className="flex items-center gap-4">
        <IconButton onClick={onMenuClick} label="Toggle sidebar">
          <Menu className="text-gray-400 hover:text-white" />
        </IconButton>
        <span className="text-xl font-bold text-red-500">StreamTube</span>
      </div>
      <form onSubmit={handleSearch} className="flex-grow max-w-lg mx-4 hidden md:flex">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search..."
          className="w-full px-4 py-2 bg-gray-800 text-white rounded-l-full focus:outline-none focus:ring-2 focus:ring-red-500 border border-gray-700"
        />
        <button
          type="submit"
          className="px-4 py-2 bg-gray-700 rounded-r-full hover:bg-gray-600 transition-colors duration-200 border-t border-r border-b border-gray-700"
          aria-label="Search"
        >
          <Search className="text-gray-400" />
        </button>
      </form>
      <div className="flex items-center gap-2">
        <IconButton onClick={onToggleDarkMode} label="Toggle dark/light mode">
          {isDarkMode ? <Sun className="text-yellow-400" /> : <Moon className="text-gray-400" />}
        </IconButton>
        <IconButton label="Notifications">
          <Bell className="text-gray-400 hover:text-white" />
        </IconButton>
        <IconButton label="Settings">
          <Settings className="text-gray-400 hover:text-white" />
        </IconButton>
        <IconButton label="User profile">
          <User className="text-gray-400 hover:text-white" />
        </IconButton>
      </div>
    </header>
  )
}

// === Sidebar Component ===
const Sidebar = ({
  isOpen,
  onLinkClick,
  isDarkMode,
}: {
  isOpen: boolean
  onLinkClick: (id: string) => void
  isDarkMode: boolean
}) => {
  const sidebarLinks = [
    { name: "Home", icon: Home, id: "home" },
    { name: "Trending", icon: TrendingUp, id: "trending" },
    { name: "Recommendations", icon: Heart, id: "recommendations" }, // Changed from Subscriptions
    { name: "Library", icon: Library, id: "library" },
    { name: "History", icon: History, id: "history" },
    { name: "Movies", icon: PlayCircle, id: "movies" },
  ]

  return (
    <nav
      className={`fixed top-16 left-0 bottom-0 z-40 bg-gray-900 transition-transform duration-300 transform ${isOpen ? "translate-x-0 w-64" : "-translate-x-full w-0"} md:translate-x-0 md:w-64 border-r border-gray-800 overflow-y-auto`}
    >
      <ul className="py-4">
        {sidebarLinks.map((link) => (
          <li key={link.id}>
            <a
              href="#"
              onClick={() => onLinkClick(link.id)}
              className="flex items-center gap-4 p-4 text-gray-300 hover:bg-gray-800 transition-colors duration-200"
            >
              <link.icon className="text-red-500" />
              <span className="font-medium">{link.name}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

// === Video Card Component ===
const VideoCard = ({ video, onClick }: { video: any; onClick: (video: any) => void }) => {
  const [isHovering, setIsHovering] = useState(false)

  return (
    <div
      className="bg-gray-800 rounded-2xl shadow-lg cursor-pointer transform hover:scale-105 transition-transform duration-300"
      onClick={() => onClick(video)}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      <div className="relative overflow-hidden rounded-t-2xl pt-[56.25%]">
        <img
          src={video.thumbnail || "/placeholder.svg"}
          alt={video.title}
          className="absolute top-0 left-0 w-full h-full object-cover transition-opacity duration-300"
        />
        {isHovering && (
          <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50">
            <PlayCircle className="text-red-500 w-16 h-16 opacity-100 transition-opacity duration-300" />
          </div>
        )}
      </div>
      <div className="p-4 flex gap-4">
        <img src={video.channelLogo || "/placeholder.svg"} alt={video.channel} className="w-10 h-10 rounded-full" />
        <div className="flex-1">
          <h4 className="text-md font-bold text-white leading-tight mb-1">{video.title}</h4>
          <p className="text-sm text-gray-400">{video.channel}</p>
          <p className="text-sm text-gray-500">
            {video.views} &bull; {video.uploadTime}
          </p>
        </div>
      </div>
    </div>
  )
}

// === Home Page Component ===
const HomePage = ({ videos, onVideoClick }: { videos: any[]; onVideoClick: (video: any) => void }) => {
  return (
    <div className="p-4 md:p-8 grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {videos.length > 0 ? (
        videos.map((video) => <VideoCard key={video.id} video={video} onClick={onVideoClick} />)
      ) : (
        <p className="text-gray-400 text-center col-span-full">No videos found matching your search.</p>
      )}
    </div>
  )
}

// === Video Detail Page Component ===
const VideoDetailPage = ({ video, onBack }: { video: any; onBack: () => void }) => {
  const [showFullDescription, setShowFullDescription] = useState(false)

  const truncatedDescription =
    video.description.length > 150 ? `${video.description.substring(0, 150)}...` : video.description

  const handleLike = () => {
    // setUserPreferences(prev =>
    //   updateUserPreferences(video, 'like', prev)
    // )
  }

  const handleShare = () => {
    // setUserPreferences(prev =>
    //   updateUserPreferences(video, 'share', prev)
    // )
  }

  return (
    <div className="p-4 md:p-8">
      <button
        onClick={onBack}
        className="flex items-center text-gray-400 hover:text-red-500 mb-4 transition-colors duration-200"
      >
        <ChevronLeft size={20} className="mr-2" /> Back to Home
      </button>

      <div className="relative pt-[56.25%] overflow-hidden rounded-2xl shadow-xl border-4 border-gray-700 mb-6">
        <iframe
          className="absolute top-0 left-0 w-full h-full rounded-2xl"
          src={video.url}
          title="YouTube video player"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        ></iframe>
      </div>

      <div className="flex flex-col md:flex-row md:items-center justify-between pb-4 border-b border-gray-700">
        <h1 className="text-2xl md:text-3xl font-bold text-white mb-2 md:mb-0">{video.title}</h1>
        <div className="flex items-center gap-4 text-gray-400">
          <IconButton label="Like" onClick={handleLike}>
            <ThumbsUp size={20} />
          </IconButton>
          <IconButton label="Dislike">
            <ThumbsDown size={20} />
          </IconButton>
          <IconButton label="Share" onClick={handleShare}>
            <Share2 size={20} />
          </IconButton>
        </div>
      </div>

      <div className="flex items-center justify-between py-4 border-b border-gray-700 mb-6">
        <div className="flex items-center gap-4">
          <img src={video.channelLogo || "/placeholder.svg"} alt={video.channel} className="w-12 h-12 rounded-full" />
          <div>
            <h4 className="font-semibold text-lg text-white">{video.channel}</h4>
            <p className="text-sm text-gray-500">
              {video.views} &bull; {video.uploadTime}
            </p>
          </div>
        </div>
        <button className="px-6 py-2 bg-red-600 hover:bg-red-700 transition-colors duration-200 rounded-full font-bold">
          Subscribe
        </button>
      </div>

      <div className="bg-gray-800 p-4 rounded-xl mb-6">
        <p className="text-gray-300 leading-relaxed">
          {showFullDescription ? video.description : truncatedDescription}
        </p>
        {video.description.length > 150 && (
          <button
            onClick={() => setShowFullDescription(!showFullDescription)}
            className="text-red-500 font-semibold mt-2 hover:underline"
          >
            {showFullDescription ? "Show Less" : "Show More"}
          </button>
        )}
      </div>

      <div>
        <h3 className="text-xl font-bold mb-4 text-white">Comments</h3>
        <ul className="space-y-4">
          {MOCK_COMMENTS.map((comment) => (
            <li key={comment.id} className="border-b border-gray-800 pb-4 last:border-b-0">
              <div className="flex items-start gap-4">
                <img
                  src={comment.avatar || "/placeholder.svg"}
                  alt={comment.author}
                  className="w-10 h-10 rounded-full"
                />
                <div className="flex-1">
                  <p className="text-sm font-semibold text-white">
                    {comment.author} <span className="text-xs text-gray-500 ml-2">{comment.time}</span>
                  </p>
                  <p className="text-gray-300 mt-1">{comment.text}</p>
                  <div className="flex items-center gap-4 mt-2 text-gray-400">
                    <button className="flex items-center gap-1 hover:text-white transition-colors duration-200">
                      <ThumbsUp size={16} /> <span>{comment.likes}</span>
                    </button>
                    <button className="flex items-center gap-1 hover:text-white transition-colors duration-200">
                      <ThumbsDown size={16} />
                    </button>
                    <button className="text-sm font-semibold hover:text-white transition-colors duration-200">
                      Reply
                    </button>
                  </div>
                </div>
              </div>
              {comment.replies.length > 0 && (
                <ul className="pl-14 mt-4 space-y-4">
                  {comment.replies.map((reply) => (
                    <li key={reply.id}>
                      <div className="flex items-start gap-4">
                        <img
                          src={reply.avatar || "/placeholder.svg"}
                          alt={reply.author}
                          className="w-8 h-8 rounded-full"
                        />
                        <div>
                          <p className="text-xs font-semibold text-white">
                            {reply.author} <span className="text-xs text-gray-500 ml-2">{reply.time}</span>
                          </p>
                          <p className="text-gray-400 mt-1 text-sm">{reply.text}</p>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

// === Movies Page Component ===
const MoviesPage = ({ onBack }: { onBack: () => void }) => {
  return (
    <div className="p-4 md:p-8">
      <button
        onClick={onBack}
        className="flex items-center text-gray-400 hover:text-red-500 mb-4 transition-colors duration-200"
      >
        <ChevronLeft size={20} className="mr-2" /> Back to Home
      </button>

      <h1 className="text-3xl font-bold text-white mb-6">Movies</h1>

      <div className="relative pt-[56.25%] overflow-hidden rounded-2xl shadow-xl border-4 border-gray-700 mb-6">
        <iframe
          className="absolute top-0 left-0 w-full h-full rounded-2xl"
          src="https://www.youtube.com/embed/jTl1k31pYyk"
          title="Dark Figure of Crime FULL MOVIE HD"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        ></iframe>
      </div>
      <div className="bg-gray-800 p-4 rounded-xl mb-8">
        <h2 className="text-xl font-bold text-white mb-2">Dark Figure of Crime (2018)</h2>
        <p className="text-gray-300">
          A thriller about a detective who hunts down a killer who confesses to multiple murders he has committed in the
          past.
        </p>
      </div>

      <div className="relative pt-[56.25%] overflow-hidden rounded-2xl shadow-xl border-4 border-gray-700 mb-6">
        <iframe
          className="absolute top-0 left-0 w-full h-full rounded-2xl"
          src="https://www.youtube.com/embed/p41kjCNwAm8"
          title="JUNGLE | Daniel Radcliffe | THRILLER | Full Movie"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        ></iframe>
      </div>
      <div className="bg-gray-800 p-4 rounded-xl mb-8">
        <h2 className="text-xl font-bold text-white mb-2">Jungle (2017)</h2>
        <p className="text-gray-300">
          A group of friends who go on a trip to the Amazon rainforest with a shady guide get separated, and one of them
          gets lost.
        </p>
      </div>

      <div className="relative pt-[56.25%] overflow-hidden rounded-2xl shadow-xl border-4 border-gray-700 mb-6">
        <iframe
          className="absolute top-0 left-0 w-full h-full rounded-2xl"
          src="https://www.youtube.com/embed/AWuxeDm1SGA"
          title="Hyena Road | Full War Movie"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        ></iframe>
      </div>
      <div className="bg-gray-800 p-4 rounded-xl">
        <h2 className="text-xl font-bold text-white mb-2">Hyena Road (2015)</h2>
        <p className="text-gray-300">
          A Canadian sniper team in Afghanistan encounters a local elder who may be an ally or a threat.
        </p>
      </div>
    </div>
  )
}

// Recommendation Engine Functions
const generateRecommendations = (allVideos: any[], viewingHistory: any[], userPreferences: any) => {
  if (viewingHistory.length === 0) {
    // Return trending videos for new users
    return allVideos.slice(0, 6).map((video) => ({
      ...video,
      recommendationReason: "Trending now",
    }))
  }

  const recommendations: any[] = []
  const watchedVideoIds = new Set(viewingHistory.map((v) => v.id))

  // Genre-based recommendations
  const favoriteGenres = userPreferences.favoriteGenres
  if (favoriteGenres.length > 0) {
    const genreMatches = allVideos
      .filter((video) => !watchedVideoIds.has(video.id) && favoriteGenres.includes(video.genre))
      .slice(0, 3)

    genreMatches.forEach((video) => {
      recommendations.push({
        ...video,
        recommendationReason: `Because you like ${video.genre}`,
      })
    })
  }

  // Channel-based recommendations
  const favoriteChannels = userPreferences.favoriteChannels
  if (favoriteChannels.length > 0) {
    const channelMatches = allVideos
      .filter((video) => !watchedVideoIds.has(video.id) && favoriteChannels.includes(video.channel))
      .slice(0, 2)

    channelMatches.forEach((video) => {
      recommendations.push({
        ...video,
        recommendationReason: `More from ${video.channel}`,
      })
    })
  }

  // Tag-based recommendations
  const watchedTags = viewingHistory.flatMap((video) => video.tags || [])
  const tagCounts = watchedTags.reduce(
    (acc, tag) => {
      acc[tag] = (acc[tag] || 0) + 1
      return acc
    },
    {} as Record<string, number>,
  )

  const topTags = Object.entries(tagCounts)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 3)
    .map(([tag]) => tag)

  if (topTags.length > 0) {
    const tagMatches = allVideos
      .filter((video) => !watchedVideoIds.has(video.id) && video.tags?.some((tag) => topTags.includes(tag)))
      .slice(0, 2)

    tagMatches.forEach((video) => {
      const matchingTag = video.tags?.find((tag) => topTags.includes(tag))
      recommendations.push({
        ...video,
        recommendationReason: `Similar to what you've watched`,
      })
    })
  }

  // Fill remaining slots with popular unwatched videos
  const remainingSlots = 8 - recommendations.length
  if (remainingSlots > 0) {
    const popularUnwatched = allVideos
      .filter((video) => !watchedVideoIds.has(video.id))
      .sort((a, b) => Number.parseInt(b.views) - Number.parseInt(a.views))
      .slice(0, remainingSlots)

    popularUnwatched.forEach((video) => {
      recommendations.push({
        ...video,
        recommendationReason: "Popular on StreamTube",
      })
    })
  }

  return recommendations.slice(0, 8)
}

const updateUserPreferences = (
  video: any,
  action: "watch" | "like" | "share" | "comment",
  currentPreferences: any,
  watchDuration?: number,
) => {
  const newPreferences = { ...currentPreferences }

  // Update favorite genres
  if (video.genre && !newPreferences.favoriteGenres.includes(video.genre)) {
    newPreferences.favoriteGenres = [...newPreferences.favoriteGenres, video.genre].slice(-5)
  }

  // Update favorite channels
  if (!newPreferences.favoriteChannels.includes(video.channel)) {
    newPreferences.favoriteChannels = [...newPreferences.favoriteChannels, video.channel].slice(-5)
  }

  // Update watch time
  if (action === "watch" && watchDuration) {
    newPreferences.watchTime[video.id] = (newPreferences.watchTime[video.id] || 0) + watchDuration
  }

  // Update interactions
  if (!newPreferences.interactions[video.id]) {
    newPreferences.interactions[video.id] = { likes: 0, shares: 0, comments: 0 }
  }

  if (action === "like") newPreferences.interactions[video.id].likes++
  if (action === "share") newPreferences.interactions[video.id].shares++
  if (action === "comment") newPreferences.interactions[video.id].comments++

  return newPreferences
}

// === Main App Component ===
export default function StreamTubeApp() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)
  const [isDarkMode, setIsDarkMode] = useState(true)
  const [currentPage, setCurrentPage] = useState("home")
  const [currentVideo, setCurrentVideo] = useState<any>(null)
  const [filteredVideos, setFilteredVideos] = useState(MOCK_VIDEOS)

  // Add these state variables after the existing ones
  const [viewingHistory, setViewingHistory] = useState<any[]>([])
  const [userPreferences, setUserPreferences] = useState({
    favoriteGenres: [] as string[],
    favoriteChannels: [] as string[],
    watchTime: {} as Record<string, number>,
    interactions: {} as Record<string, { likes: number; shares: number; comments: number }>,
  })
  const [recommendations, setRecommendations] = useState<any[]>([])
  const [showRecommendations, setShowRecommendations] = useState(false)

  // Add this useEffect after the state declarations
  React.useEffect(() => {
    const newRecommendations = generateRecommendations(MOCK_VIDEOS, viewingHistory, userPreferences)
    setRecommendations(newRecommendations)
  }, [viewingHistory, userPreferences])

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen)
  }

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode)
  }

  const handleLinkClick = (pageId: string) => {
    setCurrentPage(pageId)
    setCurrentVideo(null)
    setFilteredVideos(MOCK_VIDEOS)
  }

  const handleVideoClick = (video: any) => {
    // Add to viewing history
    const newHistoryEntry = {
      ...video,
      watchedAt: new Date().toISOString(),
      watchDuration: Math.floor(Math.random() * video.duration), // Simulate watch duration
    }

    setViewingHistory((prev) => {
      const filtered = prev.filter((v) => v.id !== video.id) // Remove if already exists
      return [newHistoryEntry, ...filtered].slice(0, 50) // Keep last 50 videos
    })

    // Update user preferences
    setUserPreferences((prev) => updateUserPreferences(video, "watch", prev, newHistoryEntry.watchDuration))

    setCurrentVideo(video)
    setCurrentPage("video")
  }

  const handleSearch = (query: string) => {
    if (query) {
      const lowerCaseQuery = query.toLowerCase()
      const filtered = MOCK_VIDEOS.filter(
        (video) =>
          video.title.toLowerCase().includes(lowerCaseQuery) ||
          video.channel.toLowerCase().includes(lowerCaseQuery) ||
          video.description.toLowerCase().includes(lowerCaseQuery),
      )
      setFilteredVideos(filtered)
    } else {
      setFilteredVideos(MOCK_VIDEOS)
    }
    setCurrentPage("home")
    setCurrentVideo(null)
  }

  const handleBackToHome = () => {
    setCurrentPage("home")
    setCurrentVideo(null)
    setFilteredVideos(MOCK_VIDEOS)
  }

  return (
    <div
      className={`${isDarkMode ? "bg-gray-950 text-gray-100" : "bg-white text-gray-900"} font-sans min-h-screen transition-colors duration-300`}
    >
      <Header
        onMenuClick={toggleSidebar}
        onSearch={handleSearch}
        onToggleDarkMode={toggleDarkMode}
        isDarkMode={isDarkMode}
      />
      <div className="flex pt-16">
        <Sidebar isOpen={isSidebarOpen} onLinkClick={handleLinkClick} isDarkMode={isDarkMode} />
        <main className={`flex-1 transition-all duration-300 ${isSidebarOpen ? "md:ml-64" : "md:ml-0"}`}>
          {currentPage === "home" && <HomePage videos={filteredVideos} onVideoClick={handleVideoClick} />}
          {currentPage === "video" && currentVideo && (
            <VideoDetailPage video={currentVideo} onBack={handleBackToHome} />
          )}
          {currentPage === "movies" && <MoviesPage onBack={handleBackToHome} />}
          {currentPage === "recommendations" && (
            <RecommendationsPage
              recommendations={recommendations}
              viewingHistory={viewingHistory}
              userPreferences={userPreferences}
              onVideoClick={handleVideoClick}
              onBack={handleBackToHome}
            />
          )}
          {currentPage === "history" && (
            <HistoryPage
              viewingHistory={viewingHistory}
              onVideoClick={handleVideoClick}
              onBack={handleBackToHome}
              onClearHistory={() => setViewingHistory([])}
            />
          )}
        </main>
      </div>
    </div>
  )
}
