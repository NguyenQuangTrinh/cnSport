package usecase

import (
	"context"
	"time"

	"backend/internal/domain"
	"go.mongodb.org/mongo-driver/bson"
)

type productUsecase struct {
	productRepo    domain.ProductRepository
	contextTimeout time.Duration
}

func NewProductUsecase(productRepo domain.ProductRepository, timeout time.Duration) domain.ProductUsecase {
	return &productUsecase{
		productRepo:    productRepo,
		contextTimeout: timeout,
	}
}

func (u *productUsecase) Create(ctx context.Context, product *domain.Product) error {
	ctx, cancel := context.WithTimeout(ctx, u.contextTimeout)
	defer cancel()

	return u.productRepo.Create(ctx, product)
}

func (u *productUsecase) GetByID(ctx context.Context, id string) (*domain.Product, error) {
	ctx, cancel := context.WithTimeout(ctx, u.contextTimeout)
	defer cancel()

	return u.productRepo.GetByID(ctx, id)
}

func (u *productUsecase) GetBySKU(ctx context.Context, sku string) (*domain.Product, error) {
	ctx, cancel := context.WithTimeout(ctx, u.contextTimeout)
	defer cancel()

	return u.productRepo.GetBySKU(ctx, sku)
}

func (u *productUsecase) Update(ctx context.Context, product *domain.Product) error {
	ctx, cancel := context.WithTimeout(ctx, u.contextTimeout)
	defer cancel()

	return u.productRepo.Update(ctx, product)
}

func (u *productUsecase) Delete(ctx context.Context, id string) error {
	ctx, cancel := context.WithTimeout(ctx, u.contextTimeout)
	defer cancel()

	return u.productRepo.Delete(ctx, id)
}

func (u *productUsecase) FetchAll(ctx context.Context, category string, status string) ([]*domain.Product, error) {
	ctx, cancel := context.WithTimeout(ctx, u.contextTimeout)
	defer cancel()

	filter := bson.M{}
	if category != "" && category != "All Categories" {
		filter["category"] = category
	}
	if status != "" && status != "All" {
		filter["status"] = status
	}

	return u.productRepo.List(ctx, filter)
}
