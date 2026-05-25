package com.blazing.blazingstore.data;

import com.blazing.blazingstore.domain.GeneroProducto;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface GeneroProductoData extends JpaRepository<GeneroProducto, Integer> {
}

