import { memo } from 'react'
import { yardSlots } from '../data/gateOpsData'

export const YardCapacityGrid = memo(function YardCapacityGrid() {
  return (
    <article className="panel">
      <header>
        <h3>Yard Visualization</h3>
        <span>Live capacity tracking by yard, bay, and slot</span>
      </header>
      <div className="yard-grid">
        {yardSlots.map((slot) => (
          <div className={`yard-slot ${slot.status.toLowerCase()}`} key={slot.id}>
            <strong>{slot.yard}</strong>
            <span>{slot.bay}</span>
            <meter min="0" max="100" value={slot.occupancy} />
            <small>{slot.occupancy}% {slot.status}</small>
          </div>
        ))}
      </div>
    </article>
  )
})
