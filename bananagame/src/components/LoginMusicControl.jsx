import { useEffect, useRef, useState } from 'react'
import { playBananaSqueak } from '../utils/audio'

export default function LoginMusicControl({ soundEnabled, setSoundEnabled }) {
  const audioRef = useRef(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [hasError, setHasError] = useState(false)

  // Pause audio on unmount
  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause()
      }
    }
  }, [])

  // Force stop any playing music whenever sound is muted
  useEffect(() => {
    if (!soundEnabled && audioRef.current) {
      audioRef.current.pause()
      setIsPlaying(false)
    }
  }, [soundEnabled])

  const toggleSound = () => {
    if (setSoundEnabled) {
      setSoundEnabled((prev) => {
        const next = !prev
        if (next) {
          setTimeout(() => playBananaSqueak(true), 60)
        }
        return next
      })
    }
  }

  const toggleMusic = async () => {
    const audio = audioRef.current
    if (!audio) return

    if (isPlaying) {
      audio.pause()
      setIsPlaying(false)
      return
    }

    setHasError(false)
    try {
      await audio.play()
      setIsPlaying(true)
    } catch (error) {
      console.error('Could not play login background music:', error)
      setIsPlaying(false)
      setHasError(true)
    }
  }

  return (
    <div className="login-music-control">
      <audio
        ref={audioRef}
        src="/audio/edugamery-music-24.mp3"
        loop
        preload="none"
        onError={() => {
          setIsPlaying(false)
          setHasError(true)
        }}
      />

      {/* Primary Mute / Unmute Button */}
      <button
        type="button"
        className={`sound-main-toggle-btn ${soundEnabled ? 'sound-on' : 'sound-off'}`}
        onClick={toggleSound}
        title={soundEnabled ? 'Click to Mute All Sound' : 'Click to Enable Sound'}
      >
        {soundEnabled ? '🔊 Sound: ON' : '🔇 Sound: OFF (MUTED)'}
      </button>

      {/* Optional Music Button (Active only if sound is unmuted) */}
      {soundEnabled && (
        <button
          type="button"
          className="login-music-button"
          onClick={toggleMusic}
          aria-pressed={isPlaying}
        >
          {isPlaying ? '⏸ Pause music' : '🎵 Background music'}
        </button>
      )}

      {hasError && <span className="login-music-error" role="status">Music unavailable</span>}
    </div>
  )
}
