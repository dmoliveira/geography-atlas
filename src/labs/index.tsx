import { lazy, Suspense } from 'react'
import type { PathId } from '../course'
import { Delta, Population, Seasons, Spectrum } from './Earth'
import { Traverse, Overlay, Moran, IndexLab } from './Spatial'
import { Routing, Design } from './Engineering'
import { Terrain } from './Terrain'
const Globe = lazy(() => import('./Globe').then((m) => ({ default: m.Globe })))
const labs = {
  maps: Globe,
  land: Delta,
  climate: Seasons,
  people: Population,
  survey: Traverse,
  gis: Overlay,
  sensing: Spectrum,
  patterns: Moran,
  routing: Routing,
  terrain: Terrain,
  databases: IndexLab,
  design: Design,
}
export default function Lab({ id }: { id: PathId }) {
  const Component = labs[id]
  return (
    <Suspense
      fallback={
        <div className="loading" role="status">
          Preparing the map…
        </div>
      }
    >
      <Component />
    </Suspense>
  )
}
