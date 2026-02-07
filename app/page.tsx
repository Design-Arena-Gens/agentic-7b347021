'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Upload,
  Play,
  Pause,
  Scissors,
  Volume2,
  VolumeX,
  Download,
  Sparkles,
  Wand2,
  Crop,
  Filter,
  Type,
  Music,
  FastForward,
  Rewind,
  SkipBack,
  SkipForward
} from 'lucide-react'

interface VideoClip {
  id: string
  name: string
  url: string
  duration: number
  startTime: number
  endTime: number
}

interface Effect {
  id: string
  name: string
  type: string
  icon: any
}

export default function VideoEditor() {
  const [videoFile, setVideoFile] = useState<File | null>(null)
  const [videoUrl, setVideoUrl] = useState<string>('')
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(1)
  const [clips, setClips] = useState<VideoClip[]>([])
  const [selectedEffect, setSelectedEffect] = useState<string | null>(null)
  const [playbackSpeed, setPlaybackSpeed] = useState(1)
  const [brightness, setBrightness] = useState(100)
  const [contrast, setContrast] = useState(100)
  const [saturation, setSaturation] = useState(100)
  const [isProcessing, setIsProcessing] = useState(false)

  const videoRef = useRef<HTMLVideoElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const effects: Effect[] = [
    { id: 'auto-cut', name: 'Auto Cut Silences', type: 'ai', icon: Scissors },
    { id: 'enhance', name: 'AI Enhance', type: 'ai', icon: Sparkles },
    { id: 'auto-caption', name: 'Auto Captions', type: 'ai', icon: Type },
    { id: 'stabilize', name: 'Stabilize', type: 'ai', icon: Wand2 },
    { id: 'background-music', name: 'Add Music', type: 'audio', icon: Music },
    { id: 'crop', name: 'Crop/Resize', type: 'transform', icon: Crop },
    { id: 'filter', name: 'Color Grade', type: 'filter', icon: Filter },
  ]

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const handleTimeUpdate = () => setCurrentTime(video.currentTime)
    const handleLoadedMetadata = () => setDuration(video.duration)
    const handleEnded = () => setIsPlaying(false)

    video.addEventListener('timeupdate', handleTimeUpdate)
    video.addEventListener('loadedmetadata', handleLoadedMetadata)
    video.addEventListener('ended', handleEnded)

    return () => {
      video.removeEventListener('timeupdate', handleTimeUpdate)
      video.removeEventListener('loadedmetadata', handleLoadedMetadata)
      video.removeEventListener('ended', handleEnded)
    }
  }, [])

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file && file.type.startsWith('video/')) {
      setVideoFile(file)
      const url = URL.createObjectURL(file)
      setVideoUrl(url)

      const newClip: VideoClip = {
        id: Date.now().toString(),
        name: file.name,
        url: url,
        duration: 0,
        startTime: 0,
        endTime: 0
      }
      setClips([newClip])
    }
  }

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause()
      } else {
        videoRef.current.play()
      }
      setIsPlaying(!isPlaying)
    }
  }

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted
      setIsMuted(!isMuted)
    }
  }

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const time = parseFloat(e.target.value)
    setCurrentTime(time)
    if (videoRef.current) {
      videoRef.current.currentTime = time
    }
  }

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const vol = parseFloat(e.target.value)
    setVolume(vol)
    if (videoRef.current) {
      videoRef.current.volume = vol
    }
  }

  const handleSpeedChange = (speed: number) => {
    setPlaybackSpeed(speed)
    if (videoRef.current) {
      videoRef.current.playbackRate = speed
    }
  }

  const skipTime = (seconds: number) => {
    if (videoRef.current) {
      videoRef.current.currentTime = Math.max(0, Math.min(duration, currentTime + seconds))
    }
  }

  const applyEffect = (effectId: string) => {
    setIsProcessing(true)
    setSelectedEffect(effectId)

    setTimeout(() => {
      setIsProcessing(false)

      switch(effectId) {
        case 'enhance':
          setBrightness(110)
          setContrast(110)
          setSaturation(105)
          break
        case 'auto-caption':
          alert('AI Captions generated! In production, this would use speech-to-text AI.')
          break
        case 'auto-cut':
          alert('Silences detected and removed! In production, this would use audio analysis AI.')
          break
        case 'stabilize':
          alert('Video stabilized! In production, this would use computer vision AI.')
          break
      }
    }, 2000)
  }

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60)
    const seconds = Math.floor(time % 60)
    return `${minutes}:${seconds.toString().padStart(2, '0')}`
  }

  const videoStyle = {
    filter: `brightness(${brightness}%) contrast(${contrast}%) saturate(${saturation}%)`
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950">
      {/* Header */}
      <header className="border-b border-gray-800 bg-gray-900/50 backdrop-blur-xl">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-blue-500 to-purple-600 p-2 rounded-lg">
                <Sparkles className="w-6 h-6" />
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                AI Video Editor
              </h1>
            </div>

            {videoUrl && (
              <button className="px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 rounded-lg font-semibold transition-all flex items-center gap-2">
                <Download className="w-4 h-4" />
                Export Video
              </button>
            )}
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Main Editor Area */}
          <div className="lg:col-span-3 space-y-6">
            {/* Video Preview */}
            <div className="bg-gray-900/50 backdrop-blur-xl rounded-2xl border border-gray-800 overflow-hidden">
              {!videoUrl ? (
                <div
                  className="aspect-video flex flex-col items-center justify-center cursor-pointer hover:bg-gray-800/50 transition-colors"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <div className="bg-gradient-to-br from-blue-600 to-purple-600 p-6 rounded-full mb-4">
                    <Upload className="w-12 h-12" />
                  </div>
                  <h2 className="text-2xl font-bold mb-2">Upload Your Video</h2>
                  <p className="text-gray-400 mb-4">Click to browse or drag and drop</p>
                  <p className="text-sm text-gray-500">Supports MP4, MOV, AVI, WebM</p>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="video/*"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                </div>
              ) : (
                <div className="relative bg-black aspect-video">
                  <video
                    ref={videoRef}
                    src={videoUrl}
                    className="w-full h-full"
                    style={videoStyle}
                  />

                  {isProcessing && (
                    <div className="absolute inset-0 bg-black/80 flex items-center justify-center">
                      <div className="text-center">
                        <div className="inline-block animate-spin rounded-full h-16 w-16 border-4 border-gray-600 border-t-blue-500 mb-4"></div>
                        <p className="text-lg font-semibold">Processing with AI...</p>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Video Controls */}
            {videoUrl && (
              <div className="bg-gray-900/50 backdrop-blur-xl rounded-2xl border border-gray-800 p-6">
                {/* Timeline Scrubber */}
                <div className="mb-6">
                  <input
                    type="range"
                    min="0"
                    max={duration || 0}
                    value={currentTime}
                    onChange={handleSeek}
                    className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
                  />
                  <div className="flex justify-between text-sm text-gray-400 mt-2">
                    <span>{formatTime(currentTime)}</span>
                    <span>{formatTime(duration)}</span>
                  </div>
                </div>

                {/* Playback Controls */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => skipTime(-10)}
                      className="p-3 hover:bg-gray-800 rounded-lg transition-colors"
                    >
                      <Rewind className="w-5 h-5" />
                    </button>

                    <button
                      onClick={() => skipTime(-5)}
                      className="p-3 hover:bg-gray-800 rounded-lg transition-colors"
                    >
                      <SkipBack className="w-5 h-5" />
                    </button>

                    <button
                      onClick={togglePlay}
                      className="p-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 rounded-full transition-all"
                    >
                      {isPlaying ? (
                        <Pause className="w-6 h-6" />
                      ) : (
                        <Play className="w-6 h-6 ml-1" />
                      )}
                    </button>

                    <button
                      onClick={() => skipTime(5)}
                      className="p-3 hover:bg-gray-800 rounded-lg transition-colors"
                    >
                      <SkipForward className="w-5 h-5" />
                    </button>

                    <button
                      onClick={() => skipTime(10)}
                      className="p-3 hover:bg-gray-800 rounded-lg transition-colors"
                    >
                      <FastForward className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="flex items-center gap-4">
                    {/* Speed Control */}
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-gray-400">Speed:</span>
                      <select
                        value={playbackSpeed}
                        onChange={(e) => handleSpeedChange(parseFloat(e.target.value))}
                        className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-1 text-sm"
                      >
                        <option value="0.5">0.5x</option>
                        <option value="0.75">0.75x</option>
                        <option value="1">1x</option>
                        <option value="1.25">1.25x</option>
                        <option value="1.5">1.5x</option>
                        <option value="2">2x</option>
                      </select>
                    </div>

                    {/* Volume Control */}
                    <div className="flex items-center gap-2">
                      <button onClick={toggleMute} className="p-2 hover:bg-gray-800 rounded-lg transition-colors">
                        {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                      </button>
                      <input
                        type="range"
                        min="0"
                        max="1"
                        step="0.1"
                        value={volume}
                        onChange={handleVolumeChange}
                        className="w-24 h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Color Adjustments */}
            {videoUrl && (
              <div className="bg-gray-900/50 backdrop-blur-xl rounded-2xl border border-gray-800 p-6">
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <Filter className="w-5 h-5" />
                  Color Adjustments
                </h3>

                <div className="space-y-4">
                  <div>
                    <label className="text-sm text-gray-400 flex justify-between mb-2">
                      <span>Brightness</span>
                      <span>{brightness}%</span>
                    </label>
                    <input
                      type="range"
                      min="0"
                      max="200"
                      value={brightness}
                      onChange={(e) => setBrightness(parseInt(e.target.value))}
                      className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
                    />
                  </div>

                  <div>
                    <label className="text-sm text-gray-400 flex justify-between mb-2">
                      <span>Contrast</span>
                      <span>{contrast}%</span>
                    </label>
                    <input
                      type="range"
                      min="0"
                      max="200"
                      value={contrast}
                      onChange={(e) => setContrast(parseInt(e.target.value))}
                      className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
                    />
                  </div>

                  <div>
                    <label className="text-sm text-gray-400 flex justify-between mb-2">
                      <span>Saturation</span>
                      <span>{saturation}%</span>
                    </label>
                    <input
                      type="range"
                      min="0"
                      max="200"
                      value={saturation}
                      onChange={(e) => setSaturation(parseInt(e.target.value))}
                      className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Effects Panel */}
          <div className="lg:col-span-1">
            <div className="bg-gray-900/50 backdrop-blur-xl rounded-2xl border border-gray-800 p-6 sticky top-8">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Wand2 className="w-5 h-5" />
                AI Effects
              </h3>

              <div className="space-y-3">
                {effects.map((effect) => (
                  <motion.button
                    key={effect.id}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => applyEffect(effect.id)}
                    disabled={!videoUrl || isProcessing}
                    className={`w-full p-4 rounded-xl border transition-all text-left ${
                      selectedEffect === effect.id
                        ? 'bg-gradient-to-r from-blue-600 to-purple-600 border-blue-500'
                        : 'bg-gray-800/50 border-gray-700 hover:border-gray-600'
                    } ${!videoUrl ? 'opacity-50 cursor-not-allowed' : ''}`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg ${
                        selectedEffect === effect.id ? 'bg-white/20' : 'bg-gray-700'
                      }`}>
                        <effect.icon className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="font-semibold">{effect.name}</div>
                        {effect.type === 'ai' && (
                          <div className="text-xs text-gray-400 flex items-center gap-1 mt-1">
                            <Sparkles className="w-3 h-3" />
                            AI Powered
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.button>
                ))}
              </div>

              {!videoUrl && (
                <div className="mt-6 p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg">
                  <p className="text-sm text-blue-300">
                    Upload a video to access AI-powered editing features
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
