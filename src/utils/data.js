export function asArray(value) {
  if (Array.isArray(value)) return value;
  if (Array.isArray(value?.content)) return value.content;
  if (Array.isArray(value?.data)) return value.data;
  if (Array.isArray(value?.items)) return value.items;
  return [];
}
export function getId(item) { return item?.id ?? item?.stayId ?? item?.serviceId ?? item?.addonId; }
export function getName(item) { return item?.name ?? item?.title ?? item?.stayName ?? item?.serviceName ?? "Details"; }
export function getDescription(item) { return item?.description ?? item?.shortDescription ?? ""; }
export function getImage(item) { return item?.imageUrl ?? item?.mainImageUrl ?? item?.coverImage ?? item?.image ?? ""; }
export function getPrice(item) { return item?.price ?? item?.basePrice ?? item?.amount; }
export function getCapacity(item) { return item?.maxGuests ?? item?.guestCapacity ?? item?.capacity; }
