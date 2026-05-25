package com.blazing.blazingstore.data;

import com.blazing.blazingstore.domain.Color;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ColorData extends JpaRepository<Color, Integer> {
    
}