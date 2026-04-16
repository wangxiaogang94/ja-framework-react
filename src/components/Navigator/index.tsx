import { Link, useMatches } from 'react-router-dom'
import useUserStore from '@/store/useUser.store'
import { twMerge } from 'tailwind-merge'
import { ReadOutlined } from '@ant-design/icons'
import MenuIconSituation from '@/assets/icons/jsx/MenuIconSituation'

type PropsType = unknown

const menus = [
  {
    id: 'situation',
    key: 'situation',
    path: '/',
    auth: '',
    component: <MenuIconSituation className="text-lg text-[#529DCE]" />,
  },
]

const AppNavigator: FC<PropsType> = memo(() => {
  const userMenus = useUserStore((s) => s.menus)
  const renderMenus = useMemo(() => {
    const set = new Set((userMenus ?? []).map((e) => e.url))
    set.add('')
    return menus.filter((e) => set.has(e.auth))
  }, [userMenus])

  const matches = useMatches()
  const usedKey = useMemo(() => new Set(matches.map((m) => m.id)), [matches])

  return (
    <nav className="h-full w-[38px] bg-ground-1 z-20 shadow-[0_2px_4px_#00000080] flex flex-col justify-between">
      <ul className="flex flex-col items-center py-3 gap-3">
        {renderMenus.map((e) => (
          <li key={e.id}>
            <Link
              to={e.path}
              className={twMerge(
                clsx(
                  'w-[28px] h-[28px] bg-ground-3 border border-solid border-ground-5 rounded',
                  'flex justify-center items-center',
                  'hover:border-fore transition-all duration-500',
                  {
                    'border-fore': usedKey.has(e.id ?? ''),
                  },
                ),
              )}
            >
              {e.component}
            </Link>
          </li>
        ))}
      </ul>
      <ul className="flex flex-col items-center pb-3 gap-3">
        <li>
          <Link
            to="/documents"
            className={twMerge(
              clsx(
                'w-[28px] h-[28px] bg-ground-3 border border-solid border-ground-5 rounded',
                'flex justify-center items-center',
                'hover:border-fore transition-all duration-500',
                {
                  'border-fore': usedKey.has('documents'),
                },
              ),
            )}
          >
            <ReadOutlined />
          </Link>
        </li>
      </ul>
    </nav>
  )
})

AppNavigator.displayName = 'AppNavigator'

export default AppNavigator
