package com.blazing.blazingstore.domain;

import jakarta.persistence.*;

@Entity
@Table(name = "product_category")
public class ProductCategory {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "product_category_id")
    private Integer productCategoryId;

    @Column(name = "product_category_name", nullable = false)
    private String productCategoryName;

    // Constructor vacío requerido por Hibernate
    public ProductCategory() {
    }

    // Constructor opcional
    public ProductCategory(String productCategoryName) {
        this.productCategoryName = productCategoryName;
    }

    // Getters y Setters

    public Integer getProductCategoryId() {
        return productCategoryId;
    }

    public void setProductCategoryId(Integer productCategoryId) {
        this.productCategoryId = productCategoryId;
    }

    public String getProductCategoryName() {
        return productCategoryName;
    }

    public void setProductCategoryName(String productCategoryName) {
        this.productCategoryName = productCategoryName;
    }
}
