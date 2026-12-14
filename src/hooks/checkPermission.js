export function hasResource(resource) {
    const stored = sessionStorage.getItem("permissions");
    if (!stored) return false;
  
    try {
      const permissions = JSON.parse(stored);
      return Array.isArray(permissions) && permissions.includes(resource);
    } catch (e) {
      console.error("Error parsing permissions from sessionStorage:", e);
      return false;
    }
}