package com.invoice.billing.service;

import com.invoice.billing.entity.Invoice;
import com.invoice.billing.entity.InvoiceItem;
import com.invoice.billing.util.NumberToWords;
import com.lowagie.text.*;
import com.lowagie.text.pdf.*;
import org.springframework.stereotype.Service;

import java.io.ByteArrayOutputStream;

@Service
public class InvoicePdfService {

    public byte[] generatePdf(Invoice invoice) {

        Document document = new Document();
        ByteArrayOutputStream out = new ByteArrayOutputStream();

        try {
            PdfWriter.getInstance(document, out);
            document.open();

            Font bold = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 10);
            Font normal = FontFactory.getFont(FontFactory.HELVETICA, 10);

            document.add(new Paragraph("TAX INVOICE", bold));
            document.add(new Paragraph("Invoice No: " + invoice.getInvoiceNumber(), normal));
            document.add(new Paragraph("Customer: " + invoice.getCustomer().getName(), normal));
            document.add(new Paragraph(" "));

            PdfPTable table = new PdfPTable(4);
            table.setWidthPercentage(100);

            table.addCell("Description");
            table.addCell("Qty");
            table.addCell("Unit Price");
            table.addCell("Amount");

            for (InvoiceItem item : invoice.getItems()) {
                table.addCell(item.getDescription());
                table.addCell(String.valueOf(item.getQuantity()));
                table.addCell(item.getUnitPrice().toString());
                table.addCell(item.getAmount().toString());
            }

            document.add(table);
            document.add(new Paragraph(" "));

            // ===== GRAND TOTAL =====
            document.add(new Paragraph(
                    "Grand Total: ₹ " + invoice.getGrandTotal(),
                    bold
            ));

            // ===== AMOUNT IN WORDS (STEP 4) =====
            String amountInWords =
                    NumberToWords.convert(invoice.getGrandTotal().longValue());

            document.add(new Paragraph(
                    "Amount in Words: Rupees " + amountInWords + " Only",
                    bold
            ));

            document.close();

        } catch (Exception e) {
            throw new RuntimeException("PDF generation failed", e);
        }

        return out.toByteArray();
    }
}
