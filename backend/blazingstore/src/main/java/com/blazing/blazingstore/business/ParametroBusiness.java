package com.blazing.blazingstore.business;

import com.blazing.blazingstore.data.ParametroSistemaData;
import com.blazing.blazingstore.domain.ParametroSistema;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class ParametroBusiness {

    @Autowired
    private ParametroSistemaData parametroSistemaData;

    @Transactional(readOnly = true)
    public List<ParametroSistema> listarParametros() {
        return parametroSistemaData.findAll();
    }

    @Transactional(readOnly = true)
    public String obtenerParametro(String nombre) {
        return parametroSistemaData.findByNombre(nombre)
            .orElseThrow(() -> new RuntimeException("Parámetro no encontrado: " + nombre))
            .getValor();
    }

    @Transactional
    public void actualizarParametro(String nombre, String valor) {
        ParametroSistema parametro = parametroSistemaData.findByNombre(nombre)
            .orElseThrow(() -> new RuntimeException("Parámetro no encontrado: " + nombre));
        parametro.setValor(valor);
        parametroSistemaData.save(parametro);
    }
}
