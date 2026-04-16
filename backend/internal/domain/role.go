package domain

// Role represents a user role in the system
type Role string

const (
	RoleSuperAdmin Role = "SUPER_ADMIN"
	RoleAdmin      Role = "ADMIN"
	RoleStaff      Role = "STAFF"
	RoleVendor     Role = "VENDOR"
	RoleCustomer   Role = "CUSTOMER"
)

// HasRole checks if a user has a specific role
func (u *User) HasRole(role Role) bool {
	for _, r := range u.Roles {
		if r == role {
			return true
		}
	}
	return false
}

// IsAdmin checks if a user is an admin or super admin
func (u *User) IsAdmin() bool {
	return u.HasRole(RoleAdmin) || u.HasRole(RoleSuperAdmin)
}

// CanManageProduct checks if a user has permission to manage products
func (u *User) CanManageProduct() bool {
	return u.HasRole(RoleAdmin) || u.HasRole(RoleSuperAdmin) || u.HasRole(RoleStaff) || u.HasRole(RoleVendor)
}
