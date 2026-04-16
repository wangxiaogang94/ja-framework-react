import useUserStore from '@/store/useUser.store'
import { LogoutOutlined, UserOutlined } from '@ant-design/icons'
import { logout as logout4A } from '@/service/modules/user'

type PropsType = unknown

const UserDownMenu: FC<PropsType> = memo(() => {
  const { t } = useTranslation()
  const username =
    useUserStore((s) => s.user?.name) ??
    t('common.unknown', { defaultValue: '未知' })
  const logout = useUserStore((s) => s.logout)

  const handleLogoutClick = useMemoizedFn(async () => {
    const token = useUserStore.getState().token
    if (!token) {
      // token 缺失时直接清理本地状态，避免接口报错
      logout()
      return
    }
    await logout4A(token)
    logout()
  })

  return (
    <ul className="border border-solid border-ground-5 rounded text-fore">
      <li className="p-2 flex items-center gap-2">
        <UserOutlined />
        <span>{username}</span>
      </li>
      <div className="bg-ground-5 h-[1px]" />
      <li>
        <button
          className="p-2 flex items-center gap-2"
          onClick={handleLogoutClick}
        >
          <LogoutOutlined />
          {t('login.logout', { defaultValue: '退出登录' })}
        </button>
      </li>
    </ul>
  )
})

UserDownMenu.displayName = 'UserDownMenu'

export default UserDownMenu
