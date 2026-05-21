import { mockApi } from '../../../services/mockApi'

export const authService = {
  login: mockApi.login,
  ssoRedirect: () => Promise.resolve({ provider: 'SSO ready' }),
}
