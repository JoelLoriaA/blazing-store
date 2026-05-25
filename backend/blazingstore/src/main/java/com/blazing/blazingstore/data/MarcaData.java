package com.blazing.blazingstore.data;
 
import com.blazing.blazingstore.domain.Marca;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
 
@Repository
public interface MarcaData extends JpaRepository<Marca, Integer> {
    List<Marca> findByActivoTrue();
}
