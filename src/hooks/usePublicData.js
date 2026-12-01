import { useQuery } from "@tanstack/react-query";
import { staysApi } from "../api/stays.api.js";
import { servicesApi } from "../api/services.api.js";
import { addonsApi } from "../api/addons.api.js";

export const useStays = () => useQuery({ queryKey: ["stays"], queryFn: staysApi.list });
export const useStay = (id) => useQuery({ queryKey: ["stay", id], queryFn: () => staysApi.get(id), enabled: !!id });
export const useServices = () => useQuery({ queryKey: ["services"], queryFn: servicesApi.list });
export const useService = (id) => useQuery({ queryKey: ["service", id], queryFn: () => servicesApi.get(id), enabled: !!id });
export const useAddons = () => useQuery({ queryKey: ["addons"], queryFn: addonsApi.list });
export const useAddon = (id) => useQuery({ queryKey: ["addon", id], queryFn: () => addonsApi.get(id), enabled: !!id });
