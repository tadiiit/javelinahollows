import { api } from "./client.js";
export const servicesApi = {
  list: async () => (await api.get("/api/public/services")).data,
  get: async (id) => (await api.get(`/api/public/services/${encodeURIComponent(id)}`)).data
};
