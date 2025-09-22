import { baseApi } from './baseApi';

export const departmentApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    createDepartment: builder.mutation({
      query: (departmentData) => ({
        url: '/department/create',
        method: 'POST',
        body: departmentData,
      }),
      invalidatesTags: ['Department'],
    }),
    getDepartmentList: builder.query({
      query: () => '/department/list',
      providesTags: ['Department'],
    }),
    getDepartment: builder.query({
      query: (id) => `/department/${id}`,
      providesTags: (result, error, id) => [{ type: 'Department', id }],
    }),
    updateDepartment: builder.mutation({
      query: ({ id, ...departmentData }) => ({
        url: `/department/update/${id}`,
        method: 'PATCH',
        body: departmentData,
      }),
      invalidatesTags: (result, error, { id }) => [{ type: 'Department', id }],
    }),
    deleteDepartment: builder.mutation({
      query: (id) => ({
        url: `/department/delete/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Department'],
    }),
  }),
});

export const {
  useCreateDepartmentMutation,
  useGetDepartmentListQuery,
  useGetDepartmentQuery,
  useUpdateDepartmentMutation,
  useDeleteDepartmentMutation,
} = departmentApi;