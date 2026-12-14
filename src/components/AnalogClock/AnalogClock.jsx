import './AnalogClock.scss'

const TICKS = Array.from({ length: 60 }, (_, index) => index)
const HOURS = Array.from({ length: 12 }, (_, index) => index + 1)

function AnalogClock({ time, showSeconds = true }) {
  const hours = time.getHours() % 12
  const minutes = time.getMinutes()
  const seconds = time.getSeconds()

  const secondsAngle = seconds * 6
  const minutesAngle = minutes * 6 + seconds * 0.1
  const hoursAngle = hours * 30 + minutes * 0.5 + seconds * (0.5 / 60)

  return (
    <div className="analog-clock" aria-label="Аналоговий годинник">
      <svg
        className="analog-clock__dial"
        viewBox="0 0 240 240"
        role="img"
        aria-label={`Поточний час ${String(time.getHours()).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`}
      >
        <circle className="analog-clock__face" cx="120" cy="120" r="112" />

        {TICKS.map((tick) => {
          const isHourTick = tick % 5 === 0
          return (
            <line
              key={tick}
              className={
                isHourTick
                  ? 'analog-clock__tick analog-clock__tick--hour'
                  : 'analog-clock__tick'
              }
              x1="120"
              y1={isHourTick ? 16 : 18}
              x2="120"
              y2={isHourTick ? 28 : 24}
              transform={`rotate(${tick * 6} 120 120)`}
            />
          )
        })}

        {HOURS.map((hour) => {
          const angleRad = ((hour * 30 - 90) * Math.PI) / 180
          const x = 120 + Math.cos(angleRad) * 80
          const y = 120 + Math.sin(angleRad) * 80

          return (
            <text
              key={hour}
              className="analog-clock__number"
              x={x}
              y={y}
              textAnchor="middle"
              dominantBaseline="central"
            >
              {hour}
            </text>
          )
        })}

        <line
          className="analog-clock__hand analog-clock__hand--hour"
          x1="120"
          y1="128"
          x2="120"
          y2="64"
          transform={`rotate(${hoursAngle} 120 120)`}
        />

        <line
          className="analog-clock__hand analog-clock__hand--minute"
          x1="120"
          y1="132"
          x2="120"
          y2="42"
          transform={`rotate(${minutesAngle} 120 120)`}
        />

        {showSeconds && (
          <line
            className="analog-clock__hand analog-clock__hand--second"
            x1="120"
            y1="142"
            x2="120"
            y2="32"
            transform={`rotate(${secondsAngle} 120 120)`}
          />
        )}

        <circle className="analog-clock__center-outer" cx="120" cy="120" r="6" />
        <circle className="analog-clock__center-inner" cx="120" cy="120" r="2.5" />
      </svg>
    </div>
  )
}

export default AnalogClock
