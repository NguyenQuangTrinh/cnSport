package http

import (
	"net/http"

	"backend/internal/domain"

	"github.com/gin-gonic/gin"
)

type ProductHandler struct {
	ProductUsecase domain.ProductUsecase
}

func NewProductHandler(pc domain.ProductUsecase) *ProductHandler {
	return &ProductHandler{
		ProductUsecase: pc,
	}
}

func (h *ProductHandler) FetchAll(c *gin.Context) {
	category := c.Query("category")
	status := c.Query("status")

	products, err := h.ProductUsecase.FetchAll(c.Request.Context(), category, status)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}

	c.JSON(http.StatusOK, products)
}

func (h *ProductHandler) GetByID(c *gin.Context) {
	id := c.Param("id")

	product, err := h.ProductUsecase.GetByID(c.Request.Context(), id)
	if err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Product not found"})
		return
	}

	c.JSON(http.StatusOK, product)
}

type CreateProductRequest struct {
	Classification struct {
		MacroCategory string `json:"macroCategory"`
		Discipline    string `json:"discipline"`
	} `json:"classification"`
	BasicInfo struct {
		Name               string   `json:"name"`
		SKU                string   `json:"sku"`
		Brand              string   `json:"brand"`
		ShortDescription   string   `json:"shortDescription"`
		DetailedDescription string   `json:"detailedDescription"`
		Tags               []string `json:"tags"`
	} `json:"basicInfo"`
	Inventory struct {
		Price             float64 `json:"price"`
		ComparePrice      float64 `json:"comparePrice"`
		StockQuantity     int     `json:"stockQuantity"`
		LowStockThreshold int     `json:"lowStockThreshold"`
		Status            string  `json:"status"`
	} `json:"inventory"`
	Media struct {
		Images     []string `json:"images"`
		Has3DAsset bool     `json:"has3DAsset"`
		ModelURL   string   `json:"modelUrl"`
	} `json:"media"`
	TechnicalSpecs map[string]interface{} `json:"technicalSpecs"`
}

func (h *ProductHandler) Create(c *gin.Context) {
	var req CreateProductRequest

	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	// Map DTO to Domain
	product := domain.Product{
		Name:                req.BasicInfo.Name,
		SKU:                 req.BasicInfo.SKU,
		Brand:               req.BasicInfo.Brand,
		Category:            req.Classification.Discipline,
		MacroCategory:       req.Classification.MacroCategory,
		Price:               req.Inventory.Price,
		ComparePrice:        req.Inventory.ComparePrice,
		Stock:               req.Inventory.StockQuantity,
		LowStockThreshold:   req.Inventory.LowStockThreshold,
		Status:              req.Inventory.Status,
		ShortDescription:    req.BasicInfo.ShortDescription,
		DetailedDescription: req.BasicInfo.DetailedDescription,
		Tags:                req.BasicInfo.Tags,
		Has3DAsset:          req.Media.Has3DAsset,
		ModelURL:            req.Media.ModelURL,
		Images:              req.Media.Images,
		TechnicalSpecs:      req.TechnicalSpecs,
	}

	err := h.ProductUsecase.Create(c.Request.Context(), &product)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}

	c.JSON(http.StatusCreated, product)
}

func (h *ProductHandler) Update(c *gin.Context) {
	var req CreateProductRequest

	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	// Map DTO to Domain
	product := domain.Product{
		Name:                req.BasicInfo.Name,
		SKU:                 req.BasicInfo.SKU,
		Brand:               req.BasicInfo.Brand,
		Category:            req.Classification.Discipline,
		MacroCategory:       req.Classification.MacroCategory,
		Price:               req.Inventory.Price,
		ComparePrice:        req.Inventory.ComparePrice,
		Stock:               req.Inventory.StockQuantity,
		LowStockThreshold:   req.Inventory.LowStockThreshold,
		Status:              req.Inventory.Status,
		ShortDescription:    req.BasicInfo.ShortDescription,
		DetailedDescription: req.BasicInfo.DetailedDescription,
		Tags:                req.BasicInfo.Tags,
		Has3DAsset:          req.Media.Has3DAsset,
		ModelURL:            req.Media.ModelURL,
		Images:              req.Media.Images,
		TechnicalSpecs:      req.TechnicalSpecs,
	}

	err := h.ProductUsecase.Update(c.Request.Context(), &product)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}

	c.JSON(http.StatusOK, product)
}

func (h *ProductHandler) Delete(c *gin.Context) {
	id := c.Param("id")

	err := h.ProductUsecase.Delete(c.Request.Context(), id)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}

	c.JSON(http.StatusOK, gin.H{"message": "Product deleted successfully"})
}
