export function formatError(error, fallback = "Something went wrong. Please try again.") {
  const data = error?.response?.data;

  if (!data) {
    return fallback;
  }

  if (typeof data === "string") {
    return data;
  }

  if (data.detail) {
    return typeof data.detail === "string" ? data.detail : JSON.stringify(data.detail);
  }

  if (data.non_field_errors?.[0]) {
    return data.non_field_errors[0];
  }

  const firstKey = Object.keys(data)[0];

  if (firstKey) {
    const value = data[firstKey];
    return Array.isArray(value) ? value[0] : String(value);
  }

  return fallback;
}
