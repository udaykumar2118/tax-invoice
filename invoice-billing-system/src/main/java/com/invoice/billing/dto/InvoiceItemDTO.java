package com.invoice.billing.dto;

import lombok.Data;
import java.math.BigDecimal;

@Data
public class InvoiceItemDTO {

    private String description;
    private String hsnCode;
    private Integer quantity;
    private BigDecimal unitPrice;
}
