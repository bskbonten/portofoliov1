import { useEffect } from 'react'
import { personal } from '../data/portfolio'
export default function useTitle(t) {
  useEffect(() => { document.title = t ? `${t} | ${personal.name}` : `${personal.name} | Portfolio` }, [t])
}
