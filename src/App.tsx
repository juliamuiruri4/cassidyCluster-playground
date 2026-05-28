import { useEffect, useMemo, useState } from 'react'

import { CodeViewer } from './components/CodeViewer'
import { GeneratorPanel } from './components/GeneratorPanel'
import { HeaderBar } from './components/HeaderBar'
import { PlayControls, type PlaySpeed } from './components/PlayControls'
import { TileGrid } from './components/TileGrid'
import { usePlayground } from './hooks/usePlayground'
import './App.css'

const PLAY_DELAY_BY_SPEED: Record<PlaySpeed, number> = {
  0.5: 1400,
  1: 900,
  2: 550,
}

function App() {
  const playground = usePlayground()
  const [length, setLength] = useState(playground.initialSequence.length)
  const [speed, setSpeed] = useState<PlaySpeed>(1)
  const [isDark, setIsDark] = useState(false)
  const { canGoNext, isPlaying, nextStep, pause } = playground

  useEffect(() => {
    document.documentElement.dataset.theme = isDark ? 'dark' : 'light'
  }, [isDark])

  const highlightedRange = useMemo<[number, number] | undefined>(() => {
    if (!playground.currentStep || playground.currentStep.reverseLeft < 0) return undefined
    return [playground.currentStep.reverseLeft, playground.currentStep.reverseRight]
  }, [playground.currentStep])

  useEffect(() => {
    if (!isPlaying) return
    if (!canGoNext) {
      pause()
      return
    }
    const timerId = window.setTimeout(() => {
      nextStep()
    }, PLAY_DELAY_BY_SPEED[speed])
    return () => window.clearTimeout(timerId)
  }, [canGoNext, isPlaying, nextStep, pause, speed])

  const handleGenerate = () => {
    playground.generate({ mode: playground.mode, length })
  }

  const handleLoadExample = () => {
    playground.loadExample()
    setLength(22)
  }

  const handleModeChange = (mode: Parameters<typeof playground.setMode>[0]) => {
    playground.setMode(mode, length)
    if (mode === 'letters') setLength(22)
  }

  const stepDescription =
    playground.currentStep?.description ??
    'Initial sequence loaded. Press Next or Play to start.'

  return (
    <div className="appRoot">
      <HeaderBar
        mode={playground.mode}
        isDark={isDark}
        onModeChange={handleModeChange}
        onToggleTheme={() => setIsDark((d) => !d)}
      />

      <main className="appShell">
        <section className="mainColumn" aria-label="Playground">
          <div className="stepCard">
            <p className="stepDescription">{stepDescription}</p>
            <div className="stepMeta">
              {playground.isSandbox && <span className="sandboxBadge">Sandbox</span>}
              {playground.isComplete && <span className="doneBadge">Clustered</span>}
            </div>
          </div>

          <div className="stage">
            <TileGrid
              tiles={playground.state}
              mode={playground.mode}
              highlightedRange={highlightedRange}
              reverseRange={highlightedRange}
              selectedIndex={playground.selectedTileIndex ?? undefined}
              sandboxIndices={[]}
              disabled={playground.isPlaying || playground.currentStepIndex > 0}
              onTileClick={playground.selectTile}
              targetLabel={
                playground.currentStep?.target
                  ? `'${playground.currentStep.target}' cluster`
                  : undefined
              }
            />
          </div>

          <p className="hint">
            <strong>Manual mode:</strong> click any tile, then click another to reverse the range between them.
            {playground.selectedTileIndex !== null && (
              <>
                {' '}
                <span className="hintActive">
                  Tile {playground.selectedTileIndex} selected — click another to reverse the range.
                </span>
              </>
            )}
          </p>

          <div className="playbackRow">
            <PlayControls
              currentStep={playground.currentStepIndex}
              totalSteps={playground.steps.length}
              isPlaying={playground.isPlaying}
              speed={speed}
              onPrev={playground.prevStep}
              onNext={playground.nextStep}
              onPlayPause={playground.togglePlay}
              onSpeedChange={setSpeed}
            />
          </div>

          <div className="stageActions">
            <button type="button" className="secondaryButton" onClick={playground.reset}>
              Reset
            </button>
            <button
              type="button"
              className="secondaryButton"
              onClick={playground.runFromCurrentState}
            >
              Run from current state
            </button>
          </div>

          <div className="generatorRow">
            <GeneratorPanel
              length={length}
              onGenerate={handleGenerate}
              onLoadExample={handleLoadExample}
              onLengthChange={(nextLength) =>
                setLength(Math.min(24, Math.max(4, nextLength || 4)))
              }
            />
          </div>
        </section>

        <aside className="codeRail" aria-label="Algorithm source">
          <CodeViewer
            highlightedLines={playground.currentStep?.highlightedLines}
            codeBranch={playground.currentStep?.codeBranch}
            stepDescription={playground.currentStep?.description}
          />
        </aside>
      </main>
    </div>
  )
}

export default App
