package com.blazing.blazingstore.data;

import jakarta.persistence.EntityManager;
import jakarta.persistence.ParameterMode;
import jakarta.persistence.PersistenceContext;
import jakarta.persistence.StoredProcedureQuery;
import org.springframework.stereotype.Repository;

@Repository
public class ClienteSPData {

    @PersistenceContext
    private EntityManager em;

    // Registra usuario + usuario_rol + cliente en una sola transacción
    // Retorna el id_cliente generado
    // La anotación @Transactional va en el Service que llame este método
    public Integer registrarCliente(String nombre,
                                    String correo,
                                    String password,
                                    String cedula,
                                    String telefono) {
        StoredProcedureQuery query = em
            .createStoredProcedureQuery("sp_registrar_cliente");

        // Registrar parámetros de entrada
        query.registerStoredProcedureParameter("p_nombre",    String.class,  ParameterMode.IN);
        query.registerStoredProcedureParameter("p_correo",    String.class,  ParameterMode.IN);
        query.registerStoredProcedureParameter("p_password",  String.class,  ParameterMode.IN);
        query.registerStoredProcedureParameter("p_cedula",    String.class,  ParameterMode.IN);
        query.registerStoredProcedureParameter("p_telefono",  String.class,  ParameterMode.IN);

        // Registrar parámetro de salida (OUTPUT en SQL Server)
        query.registerStoredProcedureParameter("p_id_cliente", Integer.class, ParameterMode.OUT);

        // Asignar valores
        query.setParameter("p_nombre",   nombre);
        query.setParameter("p_correo",   correo);
        query.setParameter("p_password", password);
        query.setParameter("p_cedula",   cedula);
        query.setParameter("p_telefono", telefono);

        query.execute();

        // Obtener el id_cliente generado por el SP
        return (Integer) query.getOutputParameterValue("p_id_cliente");
    }
}

