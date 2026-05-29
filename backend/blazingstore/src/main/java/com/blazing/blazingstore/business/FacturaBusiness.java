package com.blazing.blazingstore.business;

import com.blazing.blazingstore.data.EmpresaData;
import com.blazing.blazingstore.data.OrdenData;
import com.blazing.blazingstore.data.OrdenDetalleData;
import com.blazing.blazingstore.domain.Direccion;
import com.blazing.blazingstore.domain.Empresa;
import com.blazing.blazingstore.domain.Orden;
import com.blazing.blazingstore.domain.OrdenDetalle;
import com.itextpdf.io.image.ImageDataFactory;
import com.itextpdf.kernel.colors.ColorConstants;
import com.itextpdf.kernel.geom.PageSize;
import com.itextpdf.kernel.pdf.PdfDocument;
import com.itextpdf.kernel.pdf.PdfWriter;
import com.itextpdf.layout.Document;
import com.itextpdf.layout.element.Cell;
import com.itextpdf.layout.element.Image;
import com.itextpdf.layout.element.Paragraph;
import com.itextpdf.layout.element.Table;
import com.itextpdf.layout.properties.TextAlignment;
import com.itextpdf.layout.properties.UnitValue;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.io.ByteArrayOutputStream;
import java.math.BigDecimal;
import java.time.format.DateTimeFormatter;
import java.util.List;

@Service
public class FacturaBusiness {

    @Autowired
    private OrdenData ordenData;

    @Autowired
    private OrdenDetalleData ordenDetalleData;

    @Autowired
    private EmpresaData empresaData;

    private static final DateTimeFormatter FECHA_FMT = DateTimeFormatter.ofPattern("dd/MM/yyyy HH:mm");

    @Transactional(readOnly = true)
    public byte[] generarFacturaPDF(Integer idOrden) {
        Orden orden = ordenData.findById(idOrden)
            .orElseThrow(() -> new RuntimeException("Orden no encontrada: " + idOrden));

        List<OrdenDetalle> detalles = ordenDetalleData.findByOrden_IdOrden(idOrden);

        Empresa empresa = empresaData.findAll().stream()
            .findFirst()
            .orElseThrow(() -> new RuntimeException("No hay datos de empresa configurados"));

        try {
            ByteArrayOutputStream baos = new ByteArrayOutputStream();
            PdfWriter writer   = new PdfWriter(baos);
            PdfDocument pdfDoc = new PdfDocument(writer);
            Document doc       = new Document(pdfDoc, PageSize.A4);
            doc.setMargins(40, 40, 40, 40);

            agregarEncabezado(doc, empresa, orden);
            doc.add(new Paragraph(" "));
            agregarTablaDetalles(doc, detalles);
            doc.add(new Paragraph(" "));
            agregarTotales(doc, orden);

            doc.close();
            return baos.toByteArray();

        } catch (Exception e) {
            throw new RuntimeException("Error al generar PDF de factura #" + orden.getNumeroFactura(), e);
        }
    }

    // ────────────────────────────────────────────────────────────────
    // Encabezado: logo, datos empresa, factura, cliente, dirección
    // ────────────────────────────────────────────────────────────────

    private void agregarEncabezado(Document doc, Empresa empresa, Orden orden) throws Exception {
        // Logo (opcional — se omite si la URL falla)
        if (empresa.getLogoUrl() != null && !empresa.getLogoUrl().isBlank()) {
            try {
                Image logo = new Image(ImageDataFactory.create(new java.net.URL(empresa.getLogoUrl())));
                logo.setWidth(100);
                doc.add(logo);
            } catch (Exception ignored) {
                // Logo no disponible, continuar sin él
            }
        }

        // Datos de la empresa
        doc.add(new Paragraph(empresa.getNombre()).setBold().setFontSize(16));
        doc.add(linea("Cédula jurídica: ", empresa.getCedulaJuridica()));
        doc.add(linea("Dirección: ",       empresa.getDireccion()));
        doc.add(linea("Teléfono: ",        empresa.getTelefono()));
        doc.add(linea("Correo: ",          empresa.getCorreo()));

        doc.add(new Paragraph(" "));

        // Datos de la factura
        doc.add(new Paragraph("FACTURA").setBold().setFontSize(14)
            .setTextAlignment(TextAlignment.CENTER));
        doc.add(linea("Número de factura: ", orden.getNumeroFactura()));
        doc.add(linea("Fecha: ", orden.getFecha() != null
            ? orden.getFecha().format(FECHA_FMT) : "—"));

        // Datos del cliente
        String nombreCliente = orden.getCliente().getUsuario().getNombre();
        doc.add(linea("Cliente: ", nombreCliente));

        // Dirección de envío
        Direccion dir = orden.getDireccion();
        String direccionEnvio = dir.getProvincia() + ", " + dir.getCanton()
            + ", " + dir.getDistrito()
            + (dir.getDetalle() != null ? " — " + dir.getDetalle() : "");
        doc.add(linea("Dirección de envío: ", direccionEnvio));
    }

    // ────────────────────────────────────────────────────────────────
    // Tabla de líneas de detalle
    // ────────────────────────────────────────────────────────────────

    private void agregarTablaDetalles(Document doc, List<OrdenDetalle> detalles) {
        // Columnas: SKU | Producto | Cant. | P.Unit | Subtotal | Impuesto | Total Línea
        float[] anchos = {1.5f, 3.5f, 1f, 1.5f, 1.5f, 1.5f, 1.5f};
        Table tabla = new Table(UnitValue.createPercentArray(anchos))
            .setWidth(UnitValue.createPercentValue(100));

        // Cabecera
        String[] cabeceras = {"SKU", "Producto", "Cant.", "P. Unit.", "Subtotal", "Impuesto", "Total"};
        for (String cab : cabeceras) {
            tabla.addHeaderCell(
                new Cell().add(new Paragraph(cab).setBold())
                    .setBackgroundColor(ColorConstants.LIGHT_GRAY)
                    .setTextAlignment(TextAlignment.CENTER)
            );
        }

        // Filas
        for (OrdenDetalle d : detalles) {
            String sku          = d.getProductoItem().getSku();
            String nombreProd   = d.getProductoItem().getProducto().getNombre();

            tabla.addCell(celda(sku, TextAlignment.LEFT));
            tabla.addCell(celda(nombreProd, TextAlignment.LEFT));
            tabla.addCell(celda(String.valueOf(d.getCantidad()), TextAlignment.CENTER));
            tabla.addCell(celda(formatMonto(d.getPrecioUnitario()), TextAlignment.RIGHT));
            tabla.addCell(celda(formatMonto(d.getSubtotal()),       TextAlignment.RIGHT));
            tabla.addCell(celda(formatMonto(d.getImpuesto()),       TextAlignment.RIGHT));
            tabla.addCell(celda(formatMonto(d.getTotalLinea()),     TextAlignment.RIGHT));
        }

        doc.add(tabla);
    }

    // ────────────────────────────────────────────────────────────────
    // Sección de totales
    // ────────────────────────────────────────────────────────────────

    private void agregarTotales(Document doc, Orden orden) {
        BigDecimal costoEnvio = orden.getCostoEnvio();

        Table tabla = new Table(UnitValue.createPercentArray(new float[]{3f, 1.5f}))
            .setWidth(UnitValue.createPercentValue(50))
            .setHorizontalAlignment(com.itextpdf.layout.properties.HorizontalAlignment.RIGHT);

        tabla.addCell(celdaTotales("Subtotal:", false));
        tabla.addCell(celdaTotales(formatMonto(orden.getSubtotal()), false));

        tabla.addCell(celdaTotales("Impuesto:", false));
        tabla.addCell(celdaTotales(formatMonto(orden.getImpuestoTotal()), false));

        tabla.addCell(celdaTotales("Costo de envío:", false));
        tabla.addCell(celdaTotales(formatMonto(costoEnvio), false));

        tabla.addCell(celdaTotales("TOTAL:", true));
        tabla.addCell(celdaTotales(formatMonto(orden.getTotal()), true));

        doc.add(tabla);
    }

    // ────────────────────────────────────────────────────────────────
    // Helpers de formato
    // ────────────────────────────────────────────────────────────────

    private Paragraph linea(String etiqueta, String valor) {
        return new Paragraph(etiqueta + (valor != null ? valor : "—"));
    }

    private Cell celda(String texto, TextAlignment alineacion) {
        return new Cell().add(new Paragraph(texto != null ? texto : ""))
            .setTextAlignment(alineacion);
    }

    private Cell celdaTotales(String texto, boolean negrita) {
        Paragraph p = new Paragraph(texto);
        if (negrita) p.setBold();
        return new Cell().add(p).setTextAlignment(TextAlignment.RIGHT);
    }

    private String formatMonto(BigDecimal monto) {
        if (monto == null) return "0.00";
        return String.format("₡%,.2f", monto);
    }
}
