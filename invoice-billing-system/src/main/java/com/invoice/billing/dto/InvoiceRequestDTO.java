package com.invoice.billing.dto;

import lombok.Data;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

@Data
public class InvoiceRequestDTO {

    private String invoiceNumber;
    private LocalDate invoiceDate;
    private LocalDate dueDate;
    private String paymentTerms;

    private BigDecimal freight;

    private Long companyId;
    private Long customerId;

    private List<InvoiceItemDTO> items;
}
