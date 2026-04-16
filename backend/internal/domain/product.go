package domain

import (
	"context"
	"time"

	"go.mongodb.org/mongo-driver/bson/primitive"
)

type Product struct {
	ID                 primitive.ObjectID `json:"id,omitempty" bson:"_id,omitempty"`
	Name               string             `json:"name" bson:"name"`
	SKU                string             `json:"sku" bson:"sku"`
	Category           string             `json:"category" bson:"category"`
	MacroCategory      string             `json:"macroCategory" bson:"macroCategory"`
	Brand              string             `json:"brand" bson:"brand"`
	Price              float64            `json:"price" bson:"price"`
	ComparePrice       float64            `json:"comparePrice,omitempty" bson:"comparePrice,omitempty"`
	Stock              int                `json:"stock" bson:"stock"`
	MaxStock           int                `json:"maxStock" bson:"maxStock"`
	LowStockThreshold  int                `json:"lowStockThreshold" bson:"lowStockThreshold"`
	ShortDescription   string             `json:"shortDescription" bson:"shortDescription"`
	DetailedDescription string            `json:"detailedDescription" bson:"detailedDescription"`
	Tags               []string           `json:"tags" bson:"tags"`
	Status             string             `json:"status" bson:"status"`
	Has3DAsset         bool               `json:"has3DAsset" bson:"has3DAsset"`
	ModelURL           string             `json:"modelUrl,omitempty" bson:"modelUrl,omitempty"`
	Images             []string           `json:"images" bson:"images"`
	TechnicalSpecs     map[string]interface{} `json:"technicalSpecs" bson:"technicalSpecs"`
	CreatedAt          time.Time          `json:"createdAt" bson:"createdAt"`
	UpdatedAt          time.Time          `json:"updatedAt" bson:"updatedAt"`
}

type ProductRepository interface {
	Create(ctx context.Context, product *Product) error
	GetByID(ctx context.Context, id string) (*Product, error)
	GetBySKU(ctx context.Context, sku string) (*Product, error)
	Update(ctx context.Context, product *Product) error
	Delete(ctx context.Context, id string) error
	List(ctx context.Context, filter interface{}) ([]*Product, error)
}

type ProductUsecase interface {
	Create(ctx context.Context, product *Product) error
	GetByID(ctx context.Context, id string) (*Product, error)
	GetBySKU(ctx context.Context, sku string) (*Product, error)
	Update(ctx context.Context, product *Product) error
	Delete(ctx context.Context, id string) error
	FetchAll(ctx context.Context, category string, status string) ([]*Product, error)
}
