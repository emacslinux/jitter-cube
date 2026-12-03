import React from 'react'

// [name, mouse, keys, type] 
const ROWS = [
  ['Steer', 'Point', 'Arrow keys', 0],
  ['Faster', 'Left click', '+', 1],
  ['Slower', 'Right click', '−', 1],
  ['Pause', 'Middle click', 'Space', 1],
  ['New shape', null, 'R', 1],
  ['Shape', null, '1 2 3', 2],
]

export default function Legend() {
  return (
    <section className="legend" aria-label="How to steer">
      <p className="legend-lead legend-fine">{'Point away from the center to spin the cube. The farther out you point, the faster it turns.'}</p>
      <p className="legend-lead legend-touch">{'Tap off center to spin the cube, farther out to spin faster. Tap the center to stop.'}</p>

      <table className="legend-table legend-fine">
        <thead>
          <tr>
            <th scope="col"><span className="visually-hidden">Action</span></th>
            <th scope="col">Mouse</th>
            <th scope="col">Keys</th>
          </tr>
        </thead>
        <tbody>
          {ROWS.map(function (row, i) {
            return (
              <tr key={i}>
                <th scope="row">{row[0]}</th>
                <td>{row[1]}</td>
                <td>{row[3] == 0 ? row[2] : row[3] == 1 ? <kbd>{row[2]}</kbd> : row[2].split(' ').map((k, j) => <React.Fragment key={j}>{j > 0 ? ' ' : null}<kbd>{k}</kbd></React.Fragment>)}</td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </section>
  )
}
