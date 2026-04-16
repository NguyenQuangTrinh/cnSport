package domain

import (
	"context"
	"time"

	"go.mongodb.org/mongo-driver/bson/primitive"
)

// UserStatus defined the status of a user account
type UserStatus string

const (
	UserStatusActive  UserStatus = "ACTIVE"
	UserStatusBanned  UserStatus = "BANNED"
	UserStatusPending UserStatus = "PENDING_VERIFY"
)

// Address represents a user delivery address
type Address struct {
	Street    string `json:"street" bson:"street"`
	Ward      string `json:"ward" bson:"ward"`
	District  string `json:"district" bson:"district"`
	City      string `json:"city" bson:"city"`
	IsDefault bool   `json:"is_default" bson:"is_default"`
}

// UserProfile contains personal information of a user
type UserProfile struct {
	FullName string    `json:"full_name" bson:"full_name"`
	Phone    string    `json:"phone" bson:"phone"`
	Avatar   string    `json:"avatar,omitempty" bson:"avatar,omitempty"`
	Gender   string    `json:"gender,omitempty" bson:"gender,omitempty"`
	Birthday *time.Time `json:"birthday,omitempty" bson:"birthday,omitempty"`
}

// User represents the central user entity for CNSport
type User struct {
	ID           primitive.ObjectID `json:"id" bson:"_id,omitempty"`
	Email        string             `json:"email" bson:"email"`
	PasswordHash string             `json:"-" bson:"password_hash"`
	Profile      UserProfile        `json:"profile" bson:"profile"`
	Addresses    []Address          `json:"addresses" bson:"addresses"`
	Roles        []Role             `json:"roles" bson:"roles"`
	Status       UserStatus         `json:"status" bson:"status"`
	CreatedAt    time.Time          `json:"created_at" bson:"created_at"`
	UpdatedAt    time.Time          `json:"updated_at" bson:"updated_at"`
	LastLogin    *time.Time         `json:"last_login,omitempty" bson:"last_login,omitempty"`
}

// UserRepository defines the interface for interacting with user data
type UserRepository interface {
	Create(ctx context.Context, user *User) error
	GetByID(ctx context.Context, id string) (*User, error)
	GetByEmail(ctx context.Context, email string) (*User, error)
	Update(ctx context.Context, user *User) error
	Delete(ctx context.Context, id string) error
	List(ctx context.Context, filter interface{}) ([]*User, error)
}

// UserUsecase defines the business logic for users
type UserUsecase interface {
	Register(ctx context.Context, user *User) error
	Login(ctx context.Context, email, password string) (string, error) // Returns Token
	GetProfile(ctx context.Context, userID string) (*User, error)
	UpdateProfile(ctx context.Context, user *User) error
}
