package com.blazing.blazingstore.data;

import com.blazing.blazingstore.domain.Usuario;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

@Repository
public interface UsuarioData extends JpaRepository<Usuario, Integer> {
    // Spring Security usa este método en cada intento de login
    Optional<Usuario> findByCorreo(String correo);

    // Validar que no se registre dos veces el mismo correo
    boolean existsByCorreo(String correo);
}

