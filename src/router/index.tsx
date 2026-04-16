import { createBrowserRouter } from 'react-router-dom'
import App from '@/App'
import situation from './modules/situation'

import demo from './modules/demo'
import { DribbbleSquareOutlined } from '@ant-design/icons'

export const menus = [
  {
    key: 'situation',
    path: '/',
    auth: '',
    component: <DribbbleSquareOutlined className="text-lg text-[#529DCE]" />,
  },
]

const router = createBrowserRouter([
  {
    element: <App />,
    children: [
      situation,
      // 测试页面
      ...(import.meta.env.DEV ? [demo] : []),
    ],
  },
])

export default router
