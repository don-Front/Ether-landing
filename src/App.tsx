import { useState } from 'react'
import { SiteHeader } from './components/SiteHeader.tsx'
import { Hero } from './components/Hero.tsx'
import { Partners } from './components/Partners.tsx'
import { Studio } from './components/Studio.tsx'
import { Community } from './components/Community.tsx'
import { Journey } from './components/Journey.tsx'
import { SiteFooter } from './components/SiteFooter.tsx'

const RESULT_IMAGES = [
  '/images/cliff.jpg',
  '/images/truck.jpg',
  '/images/snow.jpg',
  '/images/canal.jpg',
  '/images/slope.jpg',
  '/images/bird-3.jpg',
]

export default function App() {
  const [prompt, setPrompt] = useState('')
  const [error, setError] = useState(false)
  const [result, setResult] = useState<{ prompt: string; image: string } | null>(null)

  function focusPrompt() {
    document.getElementById('create')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    window.setTimeout(() => document.getElementById('prompt')?.focus(), 280)
  }

  function generate(next = prompt) {
    const value = next.trim()
    if (!value) {
      setError(true)
      setResult(null)
      focusPrompt()
      return
    }
    const image = RESULT_IMAGES[value.length % RESULT_IMAGES.length]
    setError(false)
    setPrompt(value)
    setResult({ prompt: value, image })
  }

  return (
    <>
      <SiteHeader onTry={focusPrompt} />
      <main>
        <Hero onTry={focusPrompt} />
        <Partners />
        <Studio
          prompt={prompt}
          error={error}
          result={result}
          onPromptChange={(value) => {
            setPrompt(value)
            if (error) setError(false)
          }}
          onGenerate={generate}
        />
        <Community />
        <Journey />
      </main>
      <SiteFooter />
    </>
  )
}
