type StudioProps = {
  prompt: string
  error: boolean
  result: { prompt: string; image: string } | null
  onPromptChange: (value: string) => void
  onGenerate: (next?: string) => void
}

export function Studio({ prompt, error, result, onPromptChange, onGenerate }: StudioProps) {
  return (
    <section className="studio" id="create">
      <div className="wrap studio-grid">
        <article className="panel">
          <h2>Automated Image Synthesis and Design</h2>
          <p>
            With AI-powered image generation, designers and creatives can streamline their workflows
            and unlock new levels of efficiency.
          </p>
          <div className="preset-row">
            <button type="button" className="preset" onClick={() => onGenerate('YouTube thumbnail, bold type, cinematic light')}>
              <Play /> YOUTUBE
            </button>
            <button type="button" className="preset" onClick={() => onGenerate('Podcast cover, intimate portrait, purple light')}>
              <Mic /> PODCAST
            </button>
          </div>
        </article>

        <article className="panel">
          <h2>Create stunning visual in seconds</h2>
          <p>
            Generating innovative ideas is a crucial aspect of any creative endeavor. AI tools can
            help spark inspiration by analyzing vast amounts of data
          </p>
          <form
            className={`prompt${error ? ' is-error' : ''}`}
            onSubmit={(event) => {
              event.preventDefault()
              onGenerate()
            }}
          >
            <label className="sr-only" htmlFor="prompt">
              Write prompt to generate image
            </label>
            <input
              id="prompt"
              value={prompt}
              placeholder="Write Prompt To Generate Image"
              onChange={(event) => onPromptChange(event.target.value)}
            />
            <button type="submit">Generate</button>
          </form>
          {error ? <p className="prompt-error">Write a prompt first.</p> : null}
        </article>
      </div>

      {result ? (
        <div className="wrap result" role="status">
          <img src={result.image} alt="" />
          <div>
            <p className="eyebrow">Generated</p>
            <h3>{result.prompt}</h3>
            <p>A still from the Ether model, composed from the prompt you just sent.</p>
          </div>
        </div>
      ) : null}
    </section>
  )
}

function Play() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <rect x="1" y="3" width="14" height="10" rx="3" fill="#ff2a2a" />
      <path d="M7 6.2v3.6L10.2 8 7 6.2Z" fill="#fff" />
    </svg>
  )
}

function Mic() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <rect x="6" y="2" width="4" height="8" rx="2" fill="#b794f6" />
      <path d="M4.5 8a3.5 3.5 0 0 0 7 0M8 11.5V14" fill="none" stroke="#b794f6" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  )
}
