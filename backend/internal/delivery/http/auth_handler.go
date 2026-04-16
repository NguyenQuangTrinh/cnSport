package http

import (
	"net/http"
	"os"

	"backend/internal/domain"

	"github.com/gin-gonic/gin"
)

type AuthHandler struct {
	UserUsecase domain.UserUsecase
}

// NewAuthHandler creates a new Auth HTTP handler
func NewAuthHandler(u domain.UserUsecase) *AuthHandler {
	return &AuthHandler{
		UserUsecase: u,
	}
}

// Register handles user registration
func (h *AuthHandler) Register(c *gin.Context) {
	var input struct {
		Email    string `json:"email" binding:"required,email"`
		Password string `json:"password" binding:"required,min=6"`
		FullName string `json:"full_name" binding:"required"`
		Phone    string `json:"phone" binding:"required"`
	}

	if err := c.ShouldBindJSON(&input); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	user := &domain.User{
		Email:        input.Email,
		PasswordHash: input.Password, // Let usecase handle hashing
		Profile: domain.UserProfile{
			FullName: input.FullName,
			Phone:    input.Phone,
		},
	}

	if err := h.UserUsecase.Register(c.Request.Context(), user); err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}

	c.JSON(http.StatusCreated, gin.H{"message": "user registered successfully"})
}

// Login handles user login and sets HttpOnly cookie
func (h *AuthHandler) Login(c *gin.Context) {
	var input struct {
		Email    string `json:"email" binding:"required,email"`
		Password string `json:"password" binding:"required"`
	}

	if err := c.ShouldBindJSON(&input); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	token, err := h.UserUsecase.Login(c.Request.Context(), input.Email, input.Password)
	if err != nil {
		c.JSON(http.StatusUnauthorized, gin.H{"error": err.Error()})
		return
	}

	// Set HttpOnly Cookie
	isProd := os.Getenv("GIN_MODE") == "release"
	c.SetSameSite(http.SameSiteLaxMode)
	c.SetCookie("auth_token", token, 3600*24*3, "/", "", isProd, true)

	c.JSON(http.StatusOK, gin.H{"message": "login successful"})
}

// Logout clears the HttpOnly cookie
func (h *AuthHandler) Logout(c *gin.Context) {
	c.SetCookie("auth_token", "", -1, "/", "", false, true)
	c.JSON(http.StatusOK, gin.H{"message": "logout successful"})
}

// GetProfile returns the current logged in user's profile
func (h *AuthHandler) GetProfile(c *gin.Context) {
	userID, exists := c.Get("user_id")
	if !exists {
		c.JSON(http.StatusUnauthorized, gin.H{"error": "unauthorized"})
		return
	}

	user, err := h.UserUsecase.GetProfile(c.Request.Context(), userID.(string))
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}

	c.JSON(http.StatusOK, gin.H{"data": user})
}

// UpdateProfile updates the current logged in user's profile and addresses
func (h *AuthHandler) UpdateProfile(c *gin.Context) {
	userID, exists := c.Get("user_id")
	if !exists {
		c.JSON(http.StatusUnauthorized, gin.H{"error": "unauthorized"})
		return
	}

	var input struct {
		FullName  string           `json:"full_name"`
		Phone     string           `json:"phone"`
		Addresses []domain.Address `json:"addresses"`
	}

	if err := c.ShouldBindJSON(&input); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	// Fetch current user first to avoid overwriting sensitive fields
	user, err := h.UserUsecase.GetProfile(c.Request.Context(), userID.(string))
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}

	// Update fields
	if input.FullName != "" {
		user.Profile.FullName = input.FullName
	}
	if input.Phone != "" {
		user.Profile.Phone = input.Phone
	}
	if len(input.Addresses) > 0 {
		user.Addresses = input.Addresses
	}

	if err := h.UserUsecase.UpdateProfile(c.Request.Context(), user); err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}

	c.JSON(http.StatusOK, gin.H{"message": "profile updated successfully", "data": user})
}
