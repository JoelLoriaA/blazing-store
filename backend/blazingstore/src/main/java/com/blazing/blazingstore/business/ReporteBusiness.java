package com.blazing.blazingstore.business;

import com.blazing.blazingstore.data.ReporteData;
import com.blazing.blazingstore.dto.ReporteClienteDTO;
import com.blazing.blazingstore.dto.ReporteTopProductoDTO;
import com.itextpdf.kernel.colors.ColorConstants;
import com.itextpdf.kernel.geom.PageSize;
import com.itextpdf.kernel.pdf.PdfDocument;
import com.itextpdf.kernel.pdf.PdfWriter;
import com.itextpdf.layout.Document;
import com.itextpdf.layout.element.Cell;
import com.itextpdf.layout.element.Paragraph;
import com.itextpdf.layout.element.Table;
import com.itextpdf.layout.properties.TextAlignment;
import com.itextpdf.layout.properties.UnitValue;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.io.ByteArrayOutputStream;
import java.math.BigDecimal;
import java.util.List;

@Service
public class ReporteBusiness {

    @Autowired
    private ReporteData reporteData;

    // Columnas SP: id_cliente | nombre_cliente | total_comprado
    @Transactional(readOnly = true)
    public List<ReporteClienteDTO> reporteClientesMes() {
        return reporteData.reporteClientesMes().stream()
            .map(row -> new ReporteClienteDTO(
                ((Number) row[0]).intValue(),
                (String) row[1],
                new BigDecimal(row[2].toString())
            ))
            .toList();
    }

    // Columnas SP: id_categoria | nombre_categoria | id_producto | nombre_producto | total_vendido | ranking
    @Transactional(readOnly = true)
    public List<ReporteTopProductoDTO> topProductosCategoria() {
        return reporteData.topProductosPorCategoria().stream()
            .map(row -> new ReporteTopProductoDTO(
                ((Number) row[0]).intValue(),
                (String) row[1],
                ((Number) row[2]).intValue(),
                (String) row[3],
                ((Number) row[4]).intValue(),
                ((Number) row[5]).intValue()
            ))
            .toList();
    }

    @Transactional(readOnly = true)
    public byte[] reporteClientesMesPdf() {
        return generarClientesMesPdf(reporteClientesMes());
    }

    @Transactional(readOnly = true)
    public byte[] topProductosCategoriaPdf() {
        return generarTopProductosPdf(topProductosCategoria());
    }

    private byte[] generarClientesMesPdf(List<ReporteClienteDTO> datos) {
        try {
            ByteArrayOutputStream baos = new ByteArrayOutputStream();
            PdfWriter writer = new PdfWriter(baos);
            PdfDocument pdf = new PdfDocument(writer);
            Document doc = new Document(pdf, PageSize.A4);
            doc.setMargins(36, 36, 36, 36);

            doc.add(new Paragraph("Reporte de ventas por cliente - ultimo mes")
                .setBold()
                .setFontSize(16)
                .setTextAlignment(TextAlignment.CENTER));
            doc.add(new Paragraph("Clientes ordenados de mayor a menor total comprado."));

            Table tabla = new Table(UnitValue.createPercentArray(new float[]{1.2f, 3f, 1.6f}))
                .setWidth(UnitValue.createPercentValue(100));
            agregarHeader(tabla, "Codigo cliente", "Nombre cliente", "Total comprado");
            for (ReporteClienteDTO row : datos) {
                tabla.addCell(celda(String.valueOf(row.getIdCliente()), TextAlignment.CENTER));
                tabla.addCell(celda(row.getNombreCliente(), TextAlignment.LEFT));
                tabla.addCell(celda(formatoMonto(row.getTotalComprado()), TextAlignment.RIGHT));
            }

            doc.add(tabla);
            doc.close();
            return baos.toByteArray();
        } catch (Exception e) {
            throw new RuntimeException("Error al generar PDF de ventas por cliente", e);
        }
    }

    private byte[] generarTopProductosPdf(List<ReporteTopProductoDTO> datos) {
        try {
            ByteArrayOutputStream baos = new ByteArrayOutputStream();
            PdfWriter writer = new PdfWriter(baos);
            PdfDocument pdf = new PdfDocument(writer);
            Document doc = new Document(pdf, PageSize.A4);
            doc.setMargins(36, 36, 36, 36);

            doc.add(new Paragraph("Reporte top 2 productos por categoria - ultimo mes")
                .setBold()
                .setFontSize(16)
                .setTextAlignment(TextAlignment.CENTER));
            doc.add(new Paragraph("Dos productos mas vendidos en cada categoria existente."));

            Table tabla = new Table(UnitValue.createPercentArray(new float[]{2f, 2.5f, 1f, 1.2f}))
                .setWidth(UnitValue.createPercentValue(100));
            agregarHeader(tabla, "Categoria", "Producto", "Vendidos", "Ranking");
            for (ReporteTopProductoDTO row : datos) {
                tabla.addCell(celda(row.getNombreCategoria(), TextAlignment.LEFT));
                tabla.addCell(celda(row.getNombreProducto(), TextAlignment.LEFT));
                tabla.addCell(celda(String.valueOf(row.getTotalVendido()), TextAlignment.CENTER));
                tabla.addCell(celda(String.valueOf(row.getRanking()), TextAlignment.CENTER));
            }

            doc.add(tabla);
            doc.close();
            return baos.toByteArray();
        } catch (Exception e) {
            throw new RuntimeException("Error al generar PDF de top productos", e);
        }
    }

    private void agregarHeader(Table tabla, String... columnas) {
        for (String columna : columnas) {
            tabla.addHeaderCell(new Cell()
                .add(new Paragraph(columna).setBold())
                .setBackgroundColor(ColorConstants.LIGHT_GRAY)
                .setTextAlignment(TextAlignment.CENTER));
        }
    }

    private Cell celda(String texto, TextAlignment alineacion) {
        return new Cell().add(new Paragraph(texto != null ? texto : ""))
            .setTextAlignment(alineacion);
    }

    private String formatoMonto(BigDecimal monto) {
        if (monto == null) {
            return "0.00";
        }
        return String.format("%,.2f", monto);
    }
}
