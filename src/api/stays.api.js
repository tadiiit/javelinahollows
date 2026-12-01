import { api } from "./client.js";
export const staysApi = {
  list: async () => (await api.get("/api/public/stays")).data,
  get: async (id) => (await api.get(`/api/public/stays/${encodeURIComponent(id)}`)).data,
  availability: async (id, params) => (await api.get(`/api/public/stays/${encodeURIComponent(id)}/availability`, { params })).data,
  calendar: async (id, params) => (await api.get(`/api/public/stays/${encodeURIComponent(id)}/calendar`, { params })).data,
  quote: async (id, payload) => (await api.post(`/api/public/stays/${encodeURIComponent(id)}/quote`, payload)).data
};
