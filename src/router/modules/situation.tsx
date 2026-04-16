import { lazy } from 'react'
import { RouteObject } from 'react-router'

const PageSituation = lazy(() => import('@/pages/situation'))
const PageSituationAction = lazy(() => import('@/pages/situation/action'))

export default {
  id: 'situation',
  path: '/',
  element: <PageSituation />,
  children: [
    { path: 'action', element: <PageSituationAction /> },
    { path: '', element: <PageSituationAction /> },
  ],
} as RouteObject
