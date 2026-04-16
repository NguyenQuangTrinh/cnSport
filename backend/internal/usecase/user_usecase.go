package usecase

import (
	"context"
	"errors"
	"time"

	"backend/internal/domain"
	"backend/pkg/security"
)

type userUsecase struct {
	userRepo       domain.UserRepository
	jwtSecret      string
	jwtExpiration  time.Duration
}

// NewUserUsecase creates a new User usecase
func NewUserUsecase(repo domain.UserRepository, secret string, expiration time.Duration) domain.UserUsecase {
	return &userUsecase{
		userRepo:       repo,
		jwtSecret:      secret,
		jwtExpiration:  expiration,
	}
}

func (u *userUsecase) Register(ctx context.Context, user *domain.User) error {
	// Check if user already exists
	_, err := u.userRepo.GetByEmail(ctx, user.Email)
	if err == nil {
		return errors.New("user already exists")
	}

	// Hash password
	hashedPassword, err := security.HashPassword(user.PasswordHash) // Note: context suggests using PasswordHash as raw password here
	if err != nil {
		return err
	}
	user.PasswordHash = hashedPassword

	// Set default values (e.g., initial role)
	if len(user.Roles) == 0 {
		user.Roles = []domain.Role{domain.RoleCustomer}
	}
	user.Status = domain.UserStatusActive

	return u.userRepo.Create(ctx, user)
}

func (u *userUsecase) Login(ctx context.Context, email, password string) (string, error) {
	// Find user by email
	user, err := u.userRepo.GetByEmail(ctx, email)
	if err != nil {
		return "", errors.New("invalid credentials")
	}

	// Verify password
	if !security.CheckPasswordHash(password, user.PasswordHash) {
		return "", errors.New("invalid credentials")
	}

	// Generate JWT Token
	roles := make([]string, len(user.Roles))
	for i, r := range user.Roles {
		roles[i] = string(r)
	}

	token, err := security.GenerateToken(user.ID.Hex(), user.Email, roles, u.jwtSecret, u.jwtExpiration)
	if err != nil {
		return "", err
	}

	// Update last login
	now := time.Now()
	user.LastLogin = &now
	_ = u.userRepo.Update(ctx, user)

	return token, nil
}

func (u *userUsecase) GetProfile(ctx context.Context, userID string) (*domain.User, error) {
	return u.userRepo.GetByID(ctx, userID)
}

func (u *userUsecase) UpdateProfile(ctx context.Context, user *domain.User) error {
	return u.userRepo.Update(ctx, user)
}
