package com.blazing.blazingstore.data;

import com.blazing.blazingstore.domain.Talla;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface TallaData extends JpaRepository<Talla, Integer> {
    // Ordenado por el campo "orden" para mostrar S, M, L, XL o US7, US8...
    List<Talla> findAllByOrderByOrdenAsc();
    List<Talla> findByTipoTalla(String tipoTalla);
}

