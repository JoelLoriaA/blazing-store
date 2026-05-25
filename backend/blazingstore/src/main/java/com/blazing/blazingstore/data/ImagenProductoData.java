package com.blazing.blazingstore.data;

import com.blazing.blazingstore.domain.ImagenProducto;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface ImagenProductoData extends JpaRepository<ImagenProducto, Integer> {

    // Todas las imágenes de un producto (galería)
    List<ImagenProducto> findByProducto_IdProducto(Integer idProducto);

    // Solo la imagen principal — para mostrar en el catálogo
    Optional<ImagenProducto> findByProducto_IdProductoAndPrincipalTrue(Integer idProducto);
}
