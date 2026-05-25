package com.blazing.blazingstore.data;

import com.blazing.blazingstore.domain.CondicionProducto;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface CondicionProductoData extends JpaRepository<CondicionProducto, Integer> {
}


