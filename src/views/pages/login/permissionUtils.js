const normalizePermissionName = (permission) => {
  if (!permission) return null;

  if (typeof permission === "string") {
    const trimmed = permission.trim();
    return trimmed || null;
  }

  if (typeof permission === "object") {
    const candidates = [
      permission?.name,
      permission?.permission_name,
      permission?.permissionName,
      permission?.permission?.name,
      permission?.permission?.permission_name,
      permission?.permission?.permissionName,
    ];

    for (const candidate of candidates) {
      if (typeof candidate === "string" && candidate.trim()) {
        return candidate.trim();
      }
    }
  }

  return null;
};

const isAdmissionSubmoduleName = (value) => {
  const normalized = (value || "").toString().toLowerCase().trim();
  return normalized === "admission system";
};

const isAdmissionRelatedName = (value) => {
  const normalized = (value || "").toString().toLowerCase().trim();
  return normalized === "admission system"
    || (normalized.includes("admission") && normalized.includes("system"))
    || normalized === "lms"
    || normalized.includes("lms");
};

const isAdmissionRelatedRole = (role) => {
  const roleNames = [
    role?.name,
    role?.role_name,
    role?.roleName,
    role?.display_name,
    role?.title,
    role?.description,
  ];

  return roleNames.some((value) => isAdmissionRelatedName(value));
};

const collectPermissionsFromSubmodule = (submoduleEntry) => {
  const collected = [];
  const menuItems = [];

  if (Array.isArray(submoduleEntry?.menuItems)) {
    menuItems.push(...submoduleEntry.menuItems);
  }
  if (Array.isArray(submoduleEntry?.submodule?.menuItems)) {
    menuItems.push(...submoduleEntry.submodule.menuItems);
  }

  menuItems.forEach((item) => {
    const permissions = Array.isArray(item?.permissions)
      ? item.permissions
      : (Array.isArray(item?.permission_names) ? item.permission_names : []);

    permissions.forEach((permission) => {
      const permissionName = normalizePermissionName(permission);
      if (permissionName) {
        collected.push(permissionName);
      }
    });
  });

  return collected;
};

export const extractAdmissionPermissions = (detailData, targetRoleId = null) => {
  const extractedPermissions = [];
  const admissionRoleIds = [];
  const roles = Array.isArray(detailData?.data?.roles) ? detailData.data.roles : [];

  roles.forEach((role) => {
    const roleId = Number(role?.id);
    if (targetRoleId && roleId !== targetRoleId) {
      return;
    }

    let hasAdmissionAccess = false;
    const admissionPermissions = [];

    // Super Admin role (roleId === 1) always gets super_admin permission
    if (roleId === 1) {
      hasAdmissionAccess = true;
      admissionPermissions.push("super_admin");
    }

    const isRoleAdmissionRelated = isAdmissionRelatedRole(role);

    // Look for submodules under the role
    const submodulesToProcess = [];

    // 1. Direct submodules of the role
    if (Array.isArray(role?.submodules)) {
      submodulesToProcess.push(...role.submodules);
    }

    // 2. Submodules nested inside role's microservices
    if (Array.isArray(role?.microservices)) {
      role.microservices.forEach((microservice) => {
        if (Array.isArray(microservice?.submodules)) {
          submodulesToProcess.push(...microservice.submodules);
        }
      });
    }

    // Process all submodules and filter specifically for "Admission System"
    submodulesToProcess.forEach((submoduleEntry) => {
      const submoduleName = (
        submoduleEntry?.submodule?.name
        || submoduleEntry?.submoduleName
        || submoduleEntry?.name
        || ""
      ).toString();

      if (isAdmissionSubmoduleName(submoduleName)) {
        hasAdmissionAccess = true;
        collectPermissionsFromSubmodule(submoduleEntry).forEach((permissionName) => {
          admissionPermissions.push(permissionName);
        });
      }
    });

    // If the role has access to the Admission System submodule, check if we should add direct role permissions
    if (hasAdmissionAccess) {
      if (isRoleAdmissionRelated || roleId === 1) {
        const directRolePermissions = Array.isArray(role?.permissions)
          ? role.permissions
              .filter(Boolean)
              .map((permission) => normalizePermissionName(permission))
              .filter(Boolean)
          : [];
        admissionPermissions.push(...directRolePermissions);
      }
      admissionRoleIds.push(roleId);
    }

    admissionPermissions.forEach((permissionName) => {
      extractedPermissions.push(permissionName);
    });
  });

  // Flat structure fallback when roles list is empty
  if (roles.length === 0) {
    const submodules = Array.isArray(detailData?.data?.submodules) ? detailData.data.submodules : [];
    const menuItems = Array.isArray(detailData?.data?.menuItems) ? detailData.data.menuItems : [];
    const permissions = Array.isArray(detailData?.data?.permissions) ? detailData.data.permissions : [];

    const admissionSubmoduleIds = submodules
      .filter((submodule) => {
        const name = submodule?.name || submodule?.submodule?.name;
        return isAdmissionSubmoduleName(name);
      })
      .map((submodule) => submodule.id);

    if (admissionSubmoduleIds.length > 0) {
      const admissionMenuItemIds = menuItems
        .filter((item) => admissionSubmoduleIds.includes(item.submodule_id))
        .map((item) => item.id);

      permissions.forEach((permission) => {
        const menuItemId = permission?.menu_item_id;
        if (menuItemId && admissionMenuItemIds.includes(menuItemId)) {
          const permissionName = normalizePermissionName(permission);
          if (permissionName) {
            extractedPermissions.push(permissionName);
          }
        }
      });
    } else if (submodules.length === 0) {
      // Fallback if no submodules metadata exists at all
      // Only include permissions that appear to be related to the Admission System
      permissions.forEach((permission) => {
        const permissionName = normalizePermissionName(permission);
        if (
          permissionName &&
          permissionName.toString().toLowerCase().includes("admission")
        ) {
          extractedPermissions.push(permissionName);
        }
      });
    }
  }

  const uniquePermissions = [...new Set(extractedPermissions.filter(Boolean))];

  return {
    uniquePermissions,
    admissionRoleIds,
  };
};
