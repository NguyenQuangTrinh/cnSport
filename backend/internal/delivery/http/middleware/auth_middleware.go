package middleware

import (
	"net/http"
	"os"

	"backend/pkg/security"

	"github.com/gin-gonic/gin"
)

// AuthMiddleware validates the JWT token from the HttpOnly cookie or Authorization header
func AuthMiddleware() gin.HandlerFunc {
	return func(c *gin.Context) {
		// 1. Try to get token from cookie
		tokenString, err := c.Cookie("auth_token")
		
		// 2. Fallback to Authorization header
		if err != nil {
			authHeader := c.GetHeader("Authorization")
			if len(authHeader) > 7 && authHeader[:7] == "Bearer " {
				tokenString = authHeader[7:]
			}
		}

		if tokenString == "" {
			c.JSON(http.StatusUnauthorized, gin.H{"error": "unauthorized"})
			c.Abort()
			return
		}

		// 3. Validate token
		secret := os.Getenv("JWT_SECRET")
		claims, err := security.ValidateToken(tokenString, secret)
		if err != nil {
			c.JSON(http.StatusUnauthorized, gin.H{"error": "unauthorized"})
			c.Abort()
			return
		}

		// 4. Set user data in context
		c.Set("user_id", claims.UserID)
		c.Set("email", claims.Email)
		c.Set("roles", claims.Roles)

		c.Next()
	}
}
