import AnalogClock from '../AnalogClock/AnalogClock.jsx'
import DigitalClock from '../DigitalClock/DigitalClock.jsx'
import useCurrentTime from '../../hooks/useCurrentTime.js'
import './Time.scss'

function Time({
  type = 'digital',
  time,
  showSeconds = true,
  separator = '-',
}) {
  const liveTime = useCurrentTime()
  const activeTime = time ?? liveTime

  return (
    <section className={`time time--${type}`}>
      {(type === 'digital' || type === 'both') && (
        <DigitalClock
          time={activeTime}
          showSeconds={showSeconds}
          separator={separator}
        />
      )}
      {(type === 'analog' || type === 'both') && (
        <AnalogClock time={activeTime} showSeconds={showSeconds} />
      )}
    </section>
  )
}

export default Time
