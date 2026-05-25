package com.blazing.blazingstore.data;

import com.blazing.blazingstore.domain.ParametroSistema;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

@Repository
public interface ParametroSistemaData extends JpaRepository<ParametroSistema, Integer> {
    // Uso clave: parametroData.findByNombre("IMPUESTO_VENTA").get().getValor()
    // El valor nunca va hardcodeado en el código — requerimiento del enunciado
    Optional<ParametroSistema> findByNombre(String nombre);
}
