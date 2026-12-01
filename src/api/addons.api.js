import { api } from "./client.js";
export const addonsApi = {
  list: async () => (await api.get("/api/public/addons")).data,
  get: async (id) => (await api.get(`/api/public/addons/${encodeURIComponent(id)}`)).data
};
