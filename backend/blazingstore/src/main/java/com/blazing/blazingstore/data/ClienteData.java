package com.blazing.blazingstore.data;

import com.blazing.blazingstore.domain.Cliente;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

@Repository
public interface ClienteData extends JpaRepository<Cliente, Integer> {
    // Necesario para obtener el perfil del cliente logueado
    // El JWT trae el id_usuario, con esto obtenemos el Cliente
    Optional<Cliente> findByUsuario_IdUsuario(Integer idUsuario);
}
