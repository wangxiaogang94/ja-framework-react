import { Outlet } from 'react-router-dom'
import AppNavigator from './components/Navigator'
import { useTitle } from 'ahooks'
import { message } from 'antd'
import { AppMsgContext, msgMitt } from './hooks/useAppMsg'
import AppViewSuspense from './components/AppViewSuspense'
import AppHeader from '@/components/Header'

const App = () => {
  useTitle(globalConfig.title ?? '模版')

  const [messageApi, contextHolder] = message.useMessage({
    top: 45,
    maxCount: 3,
  })

  useEffect(() => {
    msgMitt.on('open', (payload) => {
      messageApi.open(payload)
    })
    return () => {
      msgMitt.off('open')
    }
  }, [messageApi])

  return (
    <div
      className={clsx(
        'w-screen h-screen overflow-hidden',
        'flex flex-col',
        'text-fore',
      )}
    >
      <AppMsgContext.Provider value={messageApi}>
        {contextHolder}
        <AppHeader />
        <div className="flex-grow overflow-hidden">
          <div className="h-full flex overflow-hidden">
            <AppNavigator />
            <main className="flex-grow bg-ground-100 relative overflow-hidden z-10">
              <div className="absolute h-full z-20 overflow-hidden">
                <AppViewSuspense>
                  <Outlet />
                </AppViewSuspense>
              </div>
            </main>
          </div>
        </div>
      </AppMsgContext.Provider>
    </div>
  )
}

export default App
