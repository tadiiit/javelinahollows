import { api } from "./client.js";

// Contract adapter: confirm the backend EnquiryRequest DTO before production use.
// This payload is deliberately generic and must be aligned to the actual Spring Boot DTO.
export async function submitEnquiry(payload) {
  const response = await api.post("/api/public/enquiries", payload);
  return response.data;
}
