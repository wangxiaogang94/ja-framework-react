import { getUserByToken } from '@/service/modules/user'
import { create } from 'zustand'
import { devtools } from 'zustand/middleware'

export interface User {
  userId: number
  username: string
  name: string
  phone: string
  remark: string
  createAt: string
  updateAt: string
}

type StateType = {
  token: string | null
  user: User | null
}

type ActionsType = {
  logout: () => void
  fetchUserInfoAndMenus: () => void
}

/** 用户信息 */
const useUserStore = create<StateType & ActionsType>()(
  devtools(
    (set, get) => ({
      token: null,
      user: null,
      // 登出
      logout: async () => {
        set({ token: null, user: null }, false, 'logout')
        await local.removeItem('token')
        const { loginUrl } = globalConfig
        location.href = loginUrl
      },
      fetchUserInfoAndMenus: async () => {
        const { token } = get()
        const res = await getUserByToken(token!)
        set({ user: res.data }, false, 'fetchUserInfoAndMenus')
      },
    }),
    {
      name: 'user',
      enabled: import.meta.env.DEV,
    },
  ),
)

export default useUserStore
