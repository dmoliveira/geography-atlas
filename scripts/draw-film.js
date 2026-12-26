// The diagrams are drawn from coordinates, curve equations and the lab graph at every frame.
import '@fontsource-variable/dm-sans/standard.css'
import '@fontsource-variable/source-serif-4/standard.css'
import { geoOrthographic, geoGraticule10, geoPath } from 'd3-geo'
import { feature } from 'topojson-client'
import world from 'world-atlas/countries-110m.json'
import { films, duration } from '../src/course/films'
import { nodes, edges, route } from '../src/labs/models'
const canvas = document.querySelector('canvas'),
  c = canvas.getContext('2d')
const serif = '"Source Serif 4 Variable"',
  sans = '"DM Sans Variable"'
const land = feature(world, world.objects.land)
const images = {}
await Promise.all(
  ['alpine', 'delta', 'city'].map(async (id) => {
    const im = new Image()
    im.src = '/art/' + id + '.webp'
    await im.decode()
    images[id] = im
  }),
)
await Promise.all([
  document.fonts.load('650 26px ' + sans),
  document.fonts.load('500 64px ' + serif),
])
const mint = '#9dd8b8',
  gold = '#ffda75',
  white = '#fcfff8',
  blue = '#7ed7e0',
  ink = '#0a2727'
const clamp = (x) => Math.max(0, Math.min(1, x))
const ease = (x) => {
  const t = clamp(x)
  return 3 * t * t - 2 * t * t * t
}
function line(points, color, w, close = false) {
  c.beginPath()
  for (const [x, y] of points) c.lineTo(x, y)
  c.strokeStyle = color
  c.lineWidth = w
  c.lineCap = 'round'
  c.lineJoin = 'round'
  c.stroke()
  if (close) {
    c.fillStyle = close
    c.fill()
  }
}
function label(text, x, y, size, color = white, font = sans, weight = 550, align = 'left') {
  c.font = weight + ' ' + size + 'px ' + font
  c.fillStyle = color
  c.textAlign = align
  c.fillText(text, x, y)
}
function dot(x, y, r, color) {
  c.fillStyle = color
  c.beginPath()
  c.arc(x, y, r, 0, Math.PI * 2)
  c.fill()
}
function spectrum(scene) {
  const im = images[scene]
  c.drawImage(im, (1280 - 2160) * 0.82, 0, 2160, 720)
  const grad = c.createLinearGradient(0, 0, 0, 720)
  grad.addColorStop(0, '#061e21ba')
  grad.addColorStop(0.45, '#061e2110')
  grad.addColorStop(1, '#061e21f0')
  c.fillStyle = grad
  c.fillRect(0, 0, 1280, 720)
}
function globe(t) {
  const proj = geoOrthographic()
    .translate([638, 343])
    .scale(196)
    .rotate([t * 116 - 50, -22])
  const path = geoPath(proj, c)
  dot(638, 343, 199, '#779993')
  dot(638, 343, 196, '#216777')
  c.beginPath()
  path(land)
  c.fillStyle = mint
  c.fill()
  c.beginPath()
  path(geoGraticule10())
  c.strokeStyle = '#ffffff4a'
  c.lineWidth = 1
  c.stroke()
  c.beginPath()
  path({
    type: 'LineString',
    coordinates: [
      [-43, -23],
      [2.35, 48.86],
    ],
  })
  c.strokeStyle = gold
  c.lineWidth = 5
  c.stroke()
  for (const p of [
    [-43, -23],
    [2.35, 48.86],
  ]) {
    const [x, y] = proj(p)
    if (Math.abs(p[0] + t * 116 - 50) < 90) {
      dot(x, y, 9, white)
      dot(x, y, 6, '#b75730')
    }
  }
  label('Geographic grid', 66, 309, 26, mint)
  label('10° intervals', 66, 347, 22)
  label('Shortest arc', 942, 309, 26, gold)
  label('Spherical model', 942, 347, 22)
}
function section(t, s) {
  const u = s === 3 ? ease(t * 1.8) : s > 3 ? 1 : 0
  const cut = (x) => {
    const d = Math.abs(x) / 475
    return 477 - 279 * ((1 - u) * d + u * d ** 3.2) - 8 * Math.sin(x / 26) * d
  }
  for (let i = 0; i < 5; i++)
    line(
      [
        [151, 192 + i * 77],
        [1124, 192 + i * 77],
      ],
      '#a2c7ad33',
      1,
    )
  for (let i = 0; i < 11; i++)
    line(
      [
        [164 + i * 95, 178],
        [164 + i * 95, 514],
      ],
      '#a2c7ad33',
      1,
    )
  const p = Array.from({ length: 201 }, (_, i) => [640 + (i - 100) * 4.75, cut((i - 100) * 4.75)])
  line([[165, 527], ...p, [1115, 527]], '#588862', 1, '#386849')
  line(p, mint, 4)
  if (s === 3) {
    const fill = clamp((1 - t) * 1.62) * 0.77
    c.save()
    c.globalAlpha = fill
    c.beginPath()
    p.forEach(([x, y]) => c.lineTo(x, y))
    c.lineTo(1115, 185)
    c.lineTo(165, 185)
    c.fillStyle = '#95e7fb'
    c.fill()
    c.clip()
    for (let i = 0; i < 13; i++) {
      const x = 180 + i * 78
      line(
        [
          [x, 205 + t * 56],
          [x + 13, 218 + t * 56],
          [x + 5, 235 + t * 56],
        ],
        white,
        2,
      )
    }
    c.restore()
  }
  const j = Math.min(200, Math.floor(200 * ease(t * 1.45)))
  if (s === 1) {
    line(p.slice(0, j + 1), gold, 6)
    dot(...p[j], 9, gold)
  } else {
    line(
      [
        [628, 471],
        [652, 471],
      ],
      blue,
      9,
    )
    label(s === 2 ? 'Narrow floor' : 'Broad floor', 640, 359, 24, white, sans, 650, 'center')
    line(
      [
        [640, 372],
        [640, 440],
      ],
      gold,
      2,
    )
  }
  label('0 km', 164, 553, 20, mint)
  label('1 km', 1115, 553, 20, mint, sans, 550, 'right')
  label('Illustrative profile', 640, 553, 19, mint, sans, 500, 'center')
}
function delta(t, s) {
  const amount = [12, 12, 9, 8][s]
  const names = ['Delivered', 'Exported', 'Change in storage'],
    vals = [amount, 9, amount - 9]
  for (let i = 0; i < 3; i++) {
    const y = 225 + i * 113
    label(names[i], 67, y + 10, 29)
    c.fillStyle = '#335351'
    c.fillRect(352, y - 22, 720, 46)
    c.fillStyle = [mint, blue, vals[i] < 0 ? '#fca974' : gold][i]
    c.fillRect(412, y - 22, 53 * vals[i] * ease(t * 2.6), 46)
    label(String(vals[i]), 1160, y + 12, 38, white, sans, 700, 'right')
  }
  line(
    [
      [412, 173],
      [412, 496],
    ],
    white,
    2,
  )
  label('Million tonnes per year', 412, 539, 23, mint)
}
function network(t, s) {
  const closed = s === 3 ? ['BD'] : s === 4 ? ['BD', 'CE'] : []
  const { path } = route(
    'A',
    'F',
    edges.filter(([a, b]) => !closed.includes(a + b)),
  )
  const pt = (k) => [82 + nodes[k][0] * 1.78, 131 + nodes[k][1] * 1.48]
  c.save()
  c.beginPath()
  c.moveTo(647, 154)
  c.bezierCurveTo(590, 278, 711, 373, 617, 535)
  c.lineWidth = 70
  c.strokeStyle = '#2a7181'
  c.stroke()
  for (const [a, b] of edges)
    line([pt(a), pt(b)], closed.includes(a + b) ? '#98523d' : '#93b8ac', 5)
  for (let i = 1; i < path.length && s > 1; i++) {
    const a = pt(path[i - 1]),
      b = pt(path[i]),
      q = clamp(ease(t * 1.6) * (path.length - 1) - (i - 1))
    line([a, [a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q]], gold, 10)
  }
  for (const [a, b, n] of edges) {
    const p = pt(a),
      q = pt(b),
      x = (p[0] + q[0]) / 2,
      y = (p[1] + q[1]) / 2
    const stop = closed.includes(a + b)
    dot(x, y, 20, stop ? '#b8422a' : ink)
    label(stop ? '×' : String(n), x, y + 9, 25, white, sans, 680, 'center')
  }
  for (const id in nodes) {
    const [x, y] = pt(id)
    dot(x, y, 30, s > 1 && path.includes(id) ? gold : mint)
    label(id, x, y + 10, 29, ink, sans, 700, 'center')
  }
  c.restore()
}
window.renderFilm = (id, seconds) => {
  let s = 0,
    local = seconds
  while (s < films[id].length - 1 && local >= films[id][s][0]) local -= films[id][s++][0]
  const [length, title, desc] = films[id][s],
    t = local / length
  c.fillStyle = ink
  c.fillRect(0, 0, 1280, 720)
  if (s === 0 || (s === 4 && id !== 'city'))
    spectrum(id === 'intro' ? (s === 4 ? 'delta' : 'alpine') : id)
  else if (id === 'intro' && s === 1) globe(t)
  else if ((id === 'intro' && s === 2) || id === 'alpine') section(t, id === 'alpine' ? s : 3)
  else if (id === 'delta') delta(t, s)
  else network(t, id === 'intro' ? (t < 0.6 ? 2 : 3) : s)
  c.fillStyle = '#071f20'
  c.fillRect(0, 572, 1280, 148)
  c.fillStyle = '#235550'
  c.fillRect(0, 712, 1280, 8)
  c.fillStyle = gold
  c.fillRect(0, 712, (1280 * seconds) / duration(id), 8)
  label(
    'TERRALAB     /     ' + (id === 'intro' ? 'FIELD GUIDE' : id.toUpperCase()),
    62,
    52,
    19,
    gold,
    sans,
    750,
  )
  label('0' + (s + 1) + '     /     05', 1217, 52, 20, white, sans, 610, 'right')
  label(title, 60, 123 + 8 * (1 - ease(t * 5)), 55, white, serif, 550)
  let row = '',
    y = 626
  c.font = '500 28px ' + sans
  for (const word of desc.split(' ')) {
    if (c.measureText(row + ' ' + word).width > 1150) {
      label(row, 62, y, 28, white, sans, 500)
      y += 40
      row = ''
    }
    row += (row ? ' ' : '') + word
  }
  if (y > 680) throw Error('Caption overflow: ' + title)
  label(row, 62, y, 28, white, sans, 500)
  return canvas.toDataURL('image/jpeg', 0.93).split(',')[1]
}
window.cuts = films
