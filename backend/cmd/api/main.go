package main

import (
	"log"
	"os"
	"time"

	"backend/internal/delivery/http"
	"backend/internal/delivery/http/middleware"
	"backend/internal/infrastructure"
	"backend/internal/repository/mongodb"
	"backend/internal/usecase"

	"github.com/gin-gonic/gin"
	"github.com/joho/godotenv"
)

func main() {
	// 1. Load environment variables
	if err := godotenv.Load(); err != nil {
		log.Println("No .env file found, starting with system environment variables.")
	}

	// 2. Initialize MongoDB
	mongoURI := os.Getenv("MONGODB_URI")
	if mongoURI == "" {
		mongoURI = "mongodb://localhost:27017"
	}
	client, err := infrastructure.InitMongoDB(mongoURI)
	if err != nil {
		log.Fatalf("Failed to connect to MongoDB: %v", err)
	}

	dbName := os.Getenv("MONGODB_DATABASE")
	if dbName == "" {
		dbName = "cnsport"
	}
	db := client.Database(dbName)

	// 3. Setup Layers (Clean Architecture)
	jwtSecret := os.Getenv("JWT_SECRET")
	jwtExpStr := os.Getenv("JWT_EXPIRATION")
	jwtExpiration, _ := time.ParseDuration(jwtExpStr)
	if jwtExpiration == 0 {
		jwtExpiration = 72 * time.Hour
	}

	userRepo := mongodb.NewUserRepository(db, "users")
	userUsecase := usecase.NewUserUsecase(userRepo, jwtSecret, jwtExpiration)
	authHandler := http.NewAuthHandler(userUsecase)

	productRepo := mongodb.NewProductRepository(db, "products")
	productUsecase := usecase.NewProductUsecase(productRepo, 10*time.Second)
	productHandler := http.NewProductHandler(productUsecase)

	// 4. Setup Gin Router
	r := gin.Default()

	// CORS Middleware (Basic implementation)
	r.Use(func(c *gin.Context) {
		c.Writer.Header().Set("Access-Control-Allow-Origin", "http://localhost:3000")
		c.Writer.Header().Set("Access-Control-Allow-Credentials", "true")
		c.Writer.Header().Set("Access-Control-Allow-Headers", "Content-Type, Content-Length, Accept-Encoding, X-CSRF-Token, Authorization, accept, origin, Cache-Control, X-Requested-With")
		c.Writer.Header().Set("Access-Control-Allow-Methods", "POST, OPTIONS, GET, PUT, DELETE")

		if c.Request.Method == "OPTIONS" {
			c.AbortWithStatus(204)
			return
		}

		c.Next()
	})

	// 5. Register Routes
	v1 := r.Group("/api/v1")
	{
		auth := v1.Group("/auth")
		{
			auth.POST("/register", authHandler.Register)
			auth.POST("/login", authHandler.Login)
			auth.POST("/logout", authHandler.Logout)
			
			// Protected routes
			auth.GET("/profile", middleware.AuthMiddleware(), authHandler.GetProfile)
			auth.PUT("/profile", middleware.AuthMiddleware(), authHandler.UpdateProfile)
		}

		products := v1.Group("/products")
		{
			products.GET("", productHandler.FetchAll)
			products.POST("", middleware.AuthMiddleware(), productHandler.Create)
			products.GET("/:id", productHandler.GetByID)
			products.PUT("/:id", middleware.AuthMiddleware(), productHandler.Update)
			products.DELETE("/:id", middleware.AuthMiddleware(), productHandler.Delete)
		}

		v1.GET("/ping", func(c *gin.Context) {
			c.JSON(200, gin.H{"message": "pong"})
		})
	}

	// 6. Start Server
	port := os.Getenv("PORT")
	if port == "" {
		port = "8080"
	}
	log.Printf("Starting CNSport backend on port %s...", port)
	if err := r.Run(":" + port); err != nil {
		log.Fatalf("Server failed to start: %v", err)
	}
}
