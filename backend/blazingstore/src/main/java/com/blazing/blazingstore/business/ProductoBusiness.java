package com.blazing.blazingstore.business;

import com.blazing.blazingstore.data.CategoriaData;
import com.blazing.blazingstore.data.ColorData;
import com.blazing.blazingstore.data.CondicionProductoData;
import com.blazing.blazingstore.data.EstadoProductoItemData;
import com.blazing.blazingstore.data.GeneroProductoData;
import com.blazing.blazingstore.data.ImagenProductoData;
import com.blazing.blazingstore.data.MarcaData;
import com.blazing.blazingstore.data.ProductoData;
import com.blazing.blazingstore.data.ProductoItemData;
import com.blazing.blazingstore.data.TallaData;
import com.blazing.blazingstore.domain.Categoria;
import com.blazing.blazingstore.domain.ImagenProducto;
import com.blazing.blazingstore.domain.Producto;
import com.blazing.blazingstore.domain.ProductoItem;
import com.blazing.blazingstore.dto.ProductoDTO;
import com.blazing.blazingstore.dto.ProductoItemDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class ProductoBusiness {

    @Autowired private ProductoData           productoData;
    @Autowired private ProductoItemData       productoItemData;
    @Autowired private ImagenProductoData     imagenProductoData;
    @Autowired private MarcaData              marcaData;
    @Autowired private CategoriaData          categoriaData;
    @Autowired private CondicionProductoData  condicionProductoData;
    @Autowired private GeneroProductoData     generoProductoData;
    @Autowired private TallaData              tallaData;
    @Autowired private ColorData              colorData;
    @Autowired private EstadoProductoItemData estadoProductoItemData;

    // ──────────────────────────── CONSULTAS PÚBLICAS ────────────────────────────

    @Transactional(readOnly = true)
    public Page<Producto> listarProductos(Pageable pageable) {
        return productoData.findByActivoTrue(pageable);
    }

    // Requiere mínimo 3 criterios: nombre, idCategoria e idMarca son obligatorios.
    // idTalla e idColor son filtros adicionales aplicados en memoria sobre los items.
    @Transactional(readOnly = true)
    public List<Producto> buscarProductos(String nombre,
                                          Integer idCategoria,
                                          Integer idMarca,
                                          Integer idTalla,
                                          Integer idColor) {
        List<Producto> productos = productoData.buscarConFiltros(nombre, idCategoria, idMarca);

        if (idTalla != null || idColor != null) {
            productos = productos.stream().filter(p -> {
                List<ProductoItem> items = productoItemData
                    .findByProducto_IdProductoAndActivoTrue(p.getIdProducto());
                return items.stream().anyMatch(item ->
                    (idTalla == null || item.getTalla().getIdTalla().equals(idTalla)) &&
                    (idColor == null || item.getColor().getIdColor().equals(idColor))
                );
            }).toList();
        }

        return productos;
    }

    @Transactional(readOnly = true)
    public Map<String, Object> obtenerDetalle(Integer idProducto) {
        Producto producto = productoData.findById(idProducto)
            .orElseThrow(() -> new RuntimeException("Producto no encontrado: " + idProducto));

        List<ProductoItem> items    = productoItemData.findByProducto_IdProductoAndActivoTrue(idProducto);
        List<ImagenProducto> imagenes = imagenProductoData.findByProducto_IdProducto(idProducto);

        Map<String, Object> detalle = new HashMap<>();
        detalle.put("producto", producto);
        detalle.put("items", items);
        detalle.put("imagenes", imagenes);
        return detalle;
    }

    // ──────────────────────────── ADMIN: PRODUCTO ────────────────────────────

    @Transactional
    public Producto crearProducto(ProductoDTO dto) {
        Producto p = new Producto();
        aplicarDtoAProducto(p, dto);
        return productoData.save(p);
    }

    @Transactional
    public Producto editarProducto(Integer idProducto, ProductoDTO dto) {
        Producto p = productoData.findById(idProducto)
            .orElseThrow(() -> new RuntimeException("Producto no encontrado: " + idProducto));
        aplicarDtoAProducto(p, dto);
        return productoData.save(p);
    }

    @Transactional
    public void desactivarProducto(Integer idProducto) {
        Producto p = productoData.findById(idProducto)
            .orElseThrow(() -> new RuntimeException("Producto no encontrado: " + idProducto));
        p.setActivo(false);
        productoData.save(p);
    }

    // ──────────────────────────── ADMIN: IMÁGENES ────────────────────────────

    @Transactional
    public ImagenProducto agregarImagen(Integer idProducto, String urlImagen, Boolean principal) {
        Producto producto = productoData.findById(idProducto)
            .orElseThrow(() -> new RuntimeException("Producto no encontrado: " + idProducto));

        if (Boolean.TRUE.equals(principal)) {
            // Quitar marca principal de las imágenes actuales antes de asignar la nueva
            imagenProductoData.findByProducto_IdProducto(idProducto).forEach(img -> {
                if (Boolean.TRUE.equals(img.getPrincipal())) {
                    img.setPrincipal(false);
                    imagenProductoData.save(img);
                }
            });
        }

        ImagenProducto imagen = new ImagenProducto();
        imagen.setProducto(producto);
        imagen.setUrlImagen(urlImagen);
        imagen.setPrincipal(Boolean.TRUE.equals(principal));
        return imagenProductoData.save(imagen);
    }

    @Transactional
    public void eliminarImagen(Integer idImagen) {
        if (!imagenProductoData.existsById(idImagen)) {
            throw new RuntimeException("Imagen no encontrada: " + idImagen);
        }
        imagenProductoData.deleteById(idImagen);
    }

    // ──────────────────────────── ADMIN: ITEMS ────────────────────────────

    @Transactional
    public ProductoItem crearItem(ProductoItemDTO dto) {
        ProductoItem item = new ProductoItem();
        aplicarDtoAItem(item, dto);
        return productoItemData.save(item);
    }

    @Transactional
    public ProductoItem editarItem(Integer idProductoItem, ProductoItemDTO dto) {
        ProductoItem item = productoItemData.findById(idProductoItem)
            .orElseThrow(() -> new RuntimeException("ProductoItem no encontrado: " + idProductoItem));
        aplicarDtoAItem(item, dto);
        return productoItemData.save(item);
    }

    // ──────────────────────────── HELPERS PRIVADOS ────────────────────────────

    private void aplicarDtoAProducto(Producto p, ProductoDTO dto) {
        p.setNombre(dto.getNombre());
        p.setDescripcion(dto.getDescripcion());
        p.setTemporada(dto.getTemporada());
        p.setPrecioBase(dto.getPrecioBase());
        p.setAplicaImpuesto(dto.getAplicaImpuesto() != null ? dto.getAplicaImpuesto() : true);

        p.setMarca(marcaData.findById(dto.getIdMarca())
            .orElseThrow(() -> new RuntimeException("Marca no encontrada: " + dto.getIdMarca())));

        p.setCondicion(condicionProductoData.findById(dto.getIdCondicion())
            .orElseThrow(() -> new RuntimeException("Condición no encontrada: " + dto.getIdCondicion())));

        p.setGenero(generoProductoData.findById(dto.getIdGenero())
            .orElseThrow(() -> new RuntimeException("Género no encontrado: " + dto.getIdGenero())));

        if (dto.getIdCategorias() != null && !dto.getIdCategorias().isEmpty()) {
            List<Categoria> categorias = categoriaData.findAllById(dto.getIdCategorias());
            if (categorias.size() != dto.getIdCategorias().size()) {
                throw new RuntimeException("Una o más categorías no existen");
            }
            p.setCategorias(categorias);
        }
    }

    private void aplicarDtoAItem(ProductoItem item, ProductoItemDTO dto) {
        item.setProducto(productoData.findById(dto.getIdProducto())
            .orElseThrow(() -> new RuntimeException("Producto no encontrado: " + dto.getIdProducto())));

        item.setTalla(tallaData.findById(dto.getIdTalla())
            .orElseThrow(() -> new RuntimeException("Talla no encontrada: " + dto.getIdTalla())));

        item.setColor(colorData.findById(dto.getIdColor())
            .orElseThrow(() -> new RuntimeException("Color no encontrado: " + dto.getIdColor())));

        item.setEstadoProductoItem(estadoProductoItemData.findById(dto.getIdEstadoProductoItem())
            .orElseThrow(() -> new RuntimeException("Estado de item no encontrado: " + dto.getIdEstadoProductoItem())));

        item.setSku(dto.getSku());
        item.setPrecioVenta(dto.getPrecioVenta());
        item.setCostoCompra(dto.getCostoCompra());
        item.setStock(dto.getStock() != null ? dto.getStock() : 0);
        item.setAutenticado(dto.getAutenticado() != null ? dto.getAutenticado() : false);
    }
}
