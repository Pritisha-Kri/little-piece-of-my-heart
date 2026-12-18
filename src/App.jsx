import { useEffect, useState } from 'react'
import Sky from './components/Sky'
import Login from './components/Login'
import Welcome from './components/Welcome'
import MemoryWall from './components/MemoryWall'
import LoveLetter from './components/LoveLetter'
import Poem from './components/Poem'
import VoiceMessage from './components/VoiceMessage'
import FinalMessage from './components/FinalMessage'
import MusicPlayer from './components/MusicPlayer'

export default function App() {
  const [unlocked, setUnlocked] = useState(false)
  const [loginMounted, setLoginMounted] = useState(true)
  useEffect(() => { document.body.classList.toggle('locked', !unlocked) }, [unlocked])
  const unlock = () => { setUnlocked(true); setTimeout(() => setLoginMounted(false), 1300) }
  return (
    <>
      <Sky />
      {loginMounted && <Login gone={unlocked} onUnlock={unlock} />}
      <main>
        <Welcome />
        <MemoryWall />
        <LoveLetter />
        <Poem />
        <VoiceMessage />
        <FinalMessage />
      </main>
      <footer>
        made with love · my only world
        <small>created in 2025 · modified in 2026</small>
      </footer>
      <MusicPlayer unlocked={unlocked} />
    </>
  )
}
