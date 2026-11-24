export default function Capitalize(value) {
  if (typeof value !== "string" || !value.trim()) return "";
  return value.charAt(0).toUpperCase() + value.slice(1);
}
