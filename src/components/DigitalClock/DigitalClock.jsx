import './DigitalClock.scss'

function formatTime(date, { showSeconds, separator }) {
  const hours = String(date.getHours()).padStart(2, '0')
  const minutes = String(date.getMinutes()).padStart(2, '0')

  if (!showSeconds) {
    return `${hours}${separator}${minutes}`
  }

  const seconds = String(date.getSeconds()).padStart(2, '0')
  return `${hours}${separator}${minutes}${separator}${seconds}`
}

function DigitalClock({ time, showSeconds = true, separator = '-' }) {
  return (
    <div className="digital-clock" aria-label="Цифровий годинник">
      <time className="digital-clock__time" dateTime={time.toISOString()}>
        {formatTime(time, { showSeconds, separator })}
      </time>
    </div>
  )
}

export default DigitalClock
