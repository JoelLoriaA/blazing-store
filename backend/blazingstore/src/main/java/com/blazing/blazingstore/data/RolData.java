package com.blazing.blazingstore.data;

import com.blazing.blazingstore.domain.Rol;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

@Repository
public interface RolData extends JpaRepository<Rol, Integer> {
    // Spring Security necesita buscar el rol por nombre al asignarlo
    Optional<Rol> findByNombre(String nombre);
}

