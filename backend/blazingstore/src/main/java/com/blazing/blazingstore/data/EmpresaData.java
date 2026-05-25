package com.blazing.blazingstore.data;

import com.blazing.blazingstore.domain.Empresa;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface EmpresaData extends JpaRepository<Empresa, Integer> {
    // Solo existe una empresa — se usa findAll().get(0) o findById(1)
}
