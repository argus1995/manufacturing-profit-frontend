import axios from "axios";

export const dataProvider = (apiUrl) => {
  const http = axios.create({
    baseURL: apiUrl,
    headers: {
      Accept: "application/json",
    },
  });

  return {
    getList: async ({ resource, pagination, sorters, filters }) => {
      // console.log(pagination); pagination.currentPage instead of pagination.current
      const { currentPage = 1, pageSize = 10 } = pagination ?? {};

      const query = {
        page: currentPage,
        per_page: pageSize,
      };

      filters?.map((filter) => {
        query[filter.field] = filter.value;
      });

      // 🔹 Add sorters
      if (sorters && sorters.length > 0) {
        query.sortField = sorters[0].field;
        query.sortOrder = sorters[0].order;
      }

      const response = await http.get(`/${resource}`, { params: query });

      return {
        data: response.data.data,
        total: response.data.total,
      };
    },
    getOne: async ({ resource, id }) => {
      const response = await http.get(`/${resource}/${id}`);
      return { data: response.data.data };
    },
    create: async ({ resource, variables }) => {
      // console.log(variables);
      const response = await http.post(`/${resource}`, variables);
      return { data: response.data.data };
    },
    update: async ({ resource, id, variables }) => {
      const response = await http.put(`/${resource}/${id}`, variables);
      return { data: response.data.data };
    },
    deleteOne: async ({ resource, id }) => {
      const response = await http.delete(`/${resource}/${id}`);
      return { data: response.data.data };
    },
    custom: async ({ url, method, filters, payload, query, headers }) => {
      const requestMethod = method.toLowerCase();
      const response = await http.request({
        url,
        method: requestMethod,
        data: payload,
        params: query,
        headers,
      });

      return {
        data: response.data,
      };
    },
  };
};
