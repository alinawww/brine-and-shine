import { InfoNote, CelebrationBanner, ProgressMeter } from '../design-system'
import type { JarState } from '../domain/fermentation'

interface Props {
  state: JarState
  dateStarted: string
}

const formatDay = (d: Date) => d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long' })

function remainingLabel(daysRemaining: number): string {
  if (daysRemaining < 1) return `${Math.ceil(daysRemaining * 24)}h left`
  const daysLeft = Math.ceil(daysRemaining)
  return `${daysLeft} day${daysLeft === 1 ? '' : 's'} left`
}

export function FermentationProgress({ state, dateStarted }: Props) {
  if (state.phase === 'draft') return (
    <InfoNote
      icon="📝"
      title="Draft jar"
      subtitle="Finish setting up to start the fermentation clock"
    />
  )

  if (state.phase === 'eaten') return (
    <CelebrationBanner icon="😋" label="All gone!" />
  )

  const isReady = state.phase === 'ready'
  const readyDateStr = formatDay(state.readyDate)

  return (
    <ProgressMeter
      isReady={isReady}
      icon={isReady ? '🎉' : '⏳'}
      title={isReady ? 'Ready to eat!' : 'Fermenting...'}
      badgeLabel={isReady ? 'Ready! 🎉' : remainingLabel(state.daysRemaining)}
      percent={state.percent}
      footerLeft={`Started ${formatDay(new Date(dateStarted))}`}
      footerRight={isReady ? `Ready since ${readyDateStr}` : `Ready around ${readyDateStr}`}
      subFooter={isReady ? undefined : `Day ${Math.floor(state.daysElapsed)} of ${state.days.max} · ${Math.round(state.percent)}% there`}
    />
  )
}
