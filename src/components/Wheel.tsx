import type { Choice } from '../choices'
import styles from './Wheel.module.css'

const RADIUS = 100
const PHOTO_RADIUS = 35
const PHOTO_Y = -46
const LABEL_RADIUS = 86

function pointAt(angle: number, radius: number) {
  const rad = (angle * Math.PI) / 180
  return `${radius * Math.sin(rad)} ${-radius * Math.cos(rad)}`
}

type Props = {
  choices: Choice[]
  rotation: number
  onSpinEnd: () => void
}

export function Wheel({ choices, rotation, onSpinEnd }: Props) {
  const slice = 360 / choices.length
  const half = slice / 2

  return (
    <div className={styles.frame}>
      <svg viewBox="-104 -104 208 208" role="img" aria-label={`Wheel: ${choices.map((c) => c.label).join(', ')}`}>
        <defs>
          <clipPath id="photo-clip">
            <circle cy={PHOTO_Y} r={PHOTO_RADIUS} />
          </clipPath>
          <path
            id="label-arc"
            d={`M ${pointAt(-half, LABEL_RADIUS)} A ${LABEL_RADIUS} ${LABEL_RADIUS} 0 0 1 ${pointAt(half, LABEL_RADIUS)}`}
          />
        </defs>
        <g className={styles.disc} style={{ transform: `rotate(${rotation}deg)` }} onTransitionEnd={onSpinEnd}>
          {choices.map(({ id, label, color, photo }, i) => {
            const scale = (PHOTO_RADIUS * 2) / photo.crop.size
            return (
              <g key={id} transform={`rotate(${i * slice})`}>
                <path
                  className={styles.slice}
                  fill={color}
                  d={`M 0 0 L ${pointAt(-half, RADIUS)} A ${RADIUS} ${RADIUS} 0 0 1 ${pointAt(half, RADIUS)} Z`}
                />
                <image
                  href={photo.src}
                  x={-photo.crop.centerX * scale}
                  y={PHOTO_Y - photo.crop.centerY * scale}
                  width={photo.width * scale}
                  height={photo.height * scale}
                  clipPath="url(#photo-clip)"
                />
                <circle className={styles.photoRing} cy={PHOTO_Y} r={PHOTO_RADIUS} />
                <text className={styles.label}>
                  <textPath href="#label-arc" startOffset="50%">
                    {label}
                  </textPath>
                </text>
              </g>
            )
          })}
        </g>
        <circle className={styles.rim} r={RADIUS} />
        <circle className={styles.hub} r="7" />
      </svg>
      <div className={styles.pointer} aria-hidden="true" />
    </div>
  )
}
