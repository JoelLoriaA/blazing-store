package com.blazing.blazingstore.domain;

import com.fasterxml.jackson.annotation.JsonBackReference;
import jakarta.persistence.*;

@Entity
@Table(name = "IMAGEN_PRODUCTO")
public class ImagenProducto {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_imagen")
    private Integer idImagen;

    @ManyToOne
    @JoinColumn(name = "id_producto", nullable = false)
    @JsonBackReference("producto-imagenes")
    private Producto producto;

    // URL externa (CDN, S3, Cloudinary, etc.)
    @Column(name = "url_imagen", nullable = false, length = 500)
    private String urlImagen;

    // Solo una imagen puede ser principal por producto
    @Column(name = "principal", nullable = false)
    private Boolean principal = false;

    public ImagenProducto() {}

    public Integer getIdImagen() { return idImagen; }
    public void setIdImagen(Integer idImagen) { this.idImagen = idImagen; }
    public Producto getProducto() { return producto; }
    public void setProducto(Producto producto) { this.producto = producto; }
    public String getUrlImagen() { return urlImagen; }
    public void setUrlImagen(String urlImagen) { this.urlImagen = urlImagen; }
    public Boolean getPrincipal() { return principal; }
    public void setPrincipal(Boolean principal) { this.principal = principal; }
}

