package com.blazing.blazingstore.business;

import com.blazing.blazingstore.data.CategoriaData;
import com.blazing.blazingstore.data.ColorData;
import com.blazing.blazingstore.data.CondicionProductoData;
import com.blazing.blazingstore.data.GeneroProductoData;
import com.blazing.blazingstore.data.MarcaData;
import com.blazing.blazingstore.data.ParametroSistemaData;
import com.blazing.blazingstore.data.TallaData;
import com.blazing.blazingstore.domain.Categoria;
import com.blazing.blazingstore.domain.Color;
import com.blazing.blazingstore.domain.CondicionProducto;
import com.blazing.blazingstore.domain.GeneroProducto;
import com.blazing.blazingstore.domain.Marca;
import com.blazing.blazingstore.domain.Talla;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

@Service
public class CatalogoBusiness {

    @Autowired
    private MarcaData marcaData;

    @Autowired
    private CategoriaData categoriaData;

    @Autowired
    private TallaData tallaData;

    @Autowired
    private ColorData colorData;

    @Autowired
    private GeneroProductoData generoProductoData;

    @Autowired
    private CondicionProductoData condicionProductoData;

    @Autowired
    private ParametroSistemaData parametroSistemaData;

    // ----- Impuesto -----

    @Transactional(readOnly = true)
    public Map<String, Object> obtenerTasaImpuesto() {
        String valor = parametroSistemaData.findByNombre("IMPUESTO_VENTA")
            .map(p -> p.getValor()).orElse("0");
        return Map.of("tasaImpuesto", new BigDecimal(valor));
    }

    // ----- Marca -----

    @Transactional(readOnly = true)
    public List<Marca> listarMarcas() {
        return marcaData.findByActivoTrue();
    }

    @Transactional(readOnly = true)
    public Marca obtenerMarca(Integer id) {
        return marcaData.findById(id)
            .orElseThrow(() -> new RuntimeException("Marca no encontrada: " + id));
    }

    @Transactional
    public Marca guardarMarca(Marca marca) {
        return marcaData.save(marca);
    }

    @Transactional
    public void eliminarMarca(Integer id) {
        Marca marca = obtenerMarca(id);
        marca.setActivo(false);
        marcaData.save(marca);
    }

    // ----- Categoria -----

    @Transactional(readOnly = true)
    public List<Categoria> listarCategorias() {
        return categoriaData.findByActivoTrue();
    }

    @Transactional(readOnly = true)
    public Categoria obtenerCategoria(Integer id) {
        return categoriaData.findById(id)
            .orElseThrow(() -> new RuntimeException("Categoría no encontrada: " + id));
    }

    @Transactional
    public Categoria guardarCategoria(Categoria categoria) {
        return categoriaData.save(categoria);
    }

    @Transactional
    public void eliminarCategoria(Integer id) {
        Categoria categoria = obtenerCategoria(id);
        categoria.setActivo(false);
        categoriaData.save(categoria);
    }

    // ----- Talla -----

    @Transactional(readOnly = true)
    public List<Talla> listarTallas() {
        return tallaData.findAllByOrderByOrdenAsc();
    }

    @Transactional(readOnly = true)
    public Talla obtenerTalla(Integer id) {
        return tallaData.findById(id)
            .orElseThrow(() -> new RuntimeException("Talla no encontrada: " + id));
    }

    @Transactional
    public Talla guardarTalla(Talla talla) {
        return tallaData.save(talla);
    }

    @Transactional
    public void eliminarTalla(Integer id) {
        tallaData.deleteById(id);
    }

    // ----- Color -----

    @Transactional(readOnly = true)
    public List<Color> listarColores() {
        return colorData.findAll();
    }

    @Transactional(readOnly = true)
    public Color obtenerColor(Integer id) {
        return colorData.findById(id)
            .orElseThrow(() -> new RuntimeException("Color no encontrado: " + id));
    }

    @Transactional
    public Color guardarColor(Color color) {
        return colorData.save(color);
    }

    @Transactional
    public void eliminarColor(Integer id) {
        colorData.deleteById(id);
    }

    // ----- GeneroProducto -----

    @Transactional(readOnly = true)
    public List<GeneroProducto> listarGeneros() {
        return generoProductoData.findAll();
    }

    @Transactional(readOnly = true)
    public GeneroProducto obtenerGenero(Integer id) {
        return generoProductoData.findById(id)
            .orElseThrow(() -> new RuntimeException("Género de producto no encontrado: " + id));
    }

    @Transactional
    public GeneroProducto guardarGenero(GeneroProducto genero) {
        return generoProductoData.save(genero);
    }

    @Transactional
    public void eliminarGenero(Integer id) {
        generoProductoData.deleteById(id);
    }

    // ----- CondicionProducto -----

    @Transactional(readOnly = true)
    public List<CondicionProducto> listarCondiciones() {
        return condicionProductoData.findAll();
    }

    @Transactional(readOnly = true)
    public CondicionProducto obtenerCondicion(Integer id) {
        return condicionProductoData.findById(id)
            .orElseThrow(() -> new RuntimeException("Condición de producto no encontrada: " + id));
    }

    @Transactional
    public CondicionProducto guardarCondicion(CondicionProducto condicion) {
        return condicionProductoData.save(condicion);
    }

    @Transactional
    public void eliminarCondicion(Integer id) {
        condicionProductoData.deleteById(id);
    }
}
