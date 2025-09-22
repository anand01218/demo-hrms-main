import { baseApi } from './baseApi';

export const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    login: builder.mutation({
      query: (credentials) => ({
        url: '/auth/login',
        method: 'POST',
        body: credentials,
      }),
      invalidatesTags: ['Auth'],
      async onQueryStarted(arg, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          console.log('Login response data:', data);
          
          // Handle different possible response structures
          const token = data.token || data.accessToken || data.access_token;
          const user = data.user || data.data?.user || data;
          const role = data.role || data.data?.role || user?.role;
          const permissions = data.permissions || data.data?.permissions || user?.permissions || [];
          
          if (token) {
            dispatch({
              type: 'auth/setCredentials',
              payload: {
                user: user,
                token: token,
                role: role,
                permissions: permissions
              }
            });
            console.log('Credentials set successfully');
          } else {
            console.error('No token found in login response');
          }
        } catch (error) {
          console.log('Login failed:', error);
        }
      },
    }),
    logout: builder.mutation({
      query: () => ({
        url: '/auth/logout',
        method: 'POST',
      }),
      invalidatesTags: ['Auth'],
      async onQueryStarted(arg, { dispatch, queryFulfilled }) {
        try {
          await queryFulfilled;
          dispatch({ type: 'auth/logout' });
        } catch (error) {
          // Even if logout fails, clear local state
          dispatch({ type: 'auth/logout' });
        }
      },
    }),
  }),
});

export const { useLoginMutation, useLogoutMutation } = authApi;