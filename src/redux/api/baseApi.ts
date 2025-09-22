import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { RootState } from '../store';

const baseQuery = fetchBaseQuery({
  baseUrl: `${process.env.NEXT_PUBLIC_API_URL}/api/v1`,
  credentials: 'include', // Include cookies in requests
  prepareHeaders: (headers) => {
    headers.set('Content-Type', 'application/json');
    return headers;
  },
});

const baseQueryWithReauth = async (args: any, api: any, extraOptions: any) => {
  console.log('API Call - URL:', args);
  console.log('API Call - Base URL:', `${process.env.NEXT_PUBLIC_API_URL}/api/v1`);
  
  const result = await baseQuery(args, api, extraOptions);
  
  console.log('API Response:', result);
  
  if (result.error?.status === 401) {
    console.log('401 Unauthorized error detected');
    console.log('Error details:', result.error);
    console.log('Full response:', result);
    
    // Temporarily disabled redirect for debugging
    // api.dispatch({ type: 'auth/logout' });
    // window.location.href = '/auth/login';
  }
  
  return result;
};

export const baseApi = createApi({
  reducerPath: 'api',
  baseQuery: baseQueryWithReauth,
  tagTypes: ['Auth', 'Admin', 'Employee', 'Department'],
  endpoints: () => ({}),
});