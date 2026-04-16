import server4A from '@/service/servers/server4A'

export const getUserByToken = async (
  token: string,
  options?: Record<string, any>,
) => {
  return server4A.post('/login/getUserByToken', { token }, options)
}

export async function logout(token: string, options?: Record<string, any>) {
  return server4A.post('/login/logout', { token }, options)
}
