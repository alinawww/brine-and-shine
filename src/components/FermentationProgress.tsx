import { InfoNote, CelebrationBanner, ProgressMeter } from '../design-system'
import { parseMaxDays, getFermentationProgress } from '../utils/parseTimeline'

interface Props {
  dateStarted: string
  timeline: string
  status: string
}

export function FermentationProgress({ dateStarted, timeline, status }: Props) {
  const maxDays = parseMaxDays(timeline)
  const progress = getFermentationProgress(dateStarted, maxDays)

  if (status === 'draft') return (
    <InfoNote
      icon="📝"
      title="Draft jar"
      subtitle="Finish setting up to start the fermentation clock"
    />
  )

  if (status === 'eaten') return (
    <CelebrationBanner icon="😋" label="All gone!" />
  )

  const targetDate = new Date(dateStarted)
  targetDate.setDate(targetDate.getDate() + maxDays)
  const readyDateStr = targetDate.toLocaleDateString('en-GB', {
    day: 'numeric', month: 'long',
  })

  return (
    <ProgressMeter
      isReady={progress.isReady}
      icon={progress.isReady ? '🎉' : '⏳'}
      title={progress.isReady ? 'Ready to eat!' : 'Fermenting...'}
      badgeLabel={progress.label}
      percent={progress.percentComplete}
      footerLeft={`Started ${new Date(dateStarted).toLocaleDateString('en-GB', { day: 'numeric', month: 'long' })}`}
      footerRight={progress.isReady ? `Ready since ${readyDateStr}` : `Ready around ${readyDateStr}`}
      subFooter={progress.isReady ? undefined : `Day ${Math.floor(progress.daysElapsed)} of ${maxDays} · ${Math.round(progress.percentComplete)}% there`}
    />
  )
}
