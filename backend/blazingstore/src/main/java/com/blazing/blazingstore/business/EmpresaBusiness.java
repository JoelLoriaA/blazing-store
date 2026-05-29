package com.blazing.blazingstore.business;

import com.blazing.blazingstore.data.EmpresaData;
import com.blazing.blazingstore.domain.Empresa;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class EmpresaBusiness {

    @Autowired
    private EmpresaData empresaData;

    @Transactional(readOnly = true)
    public Empresa obtenerEmpresa() {
        return empresaData.findAll().stream()
            .findFirst()
            .orElseThrow(() -> new RuntimeException("No hay datos de empresa configurados"));
    }

    @Transactional
    public Empresa actualizarEmpresa(Empresa empresa) {
        return empresaData.save(empresa);
    }
}
