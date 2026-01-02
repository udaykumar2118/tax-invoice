package com.invoice.billing.service;

import com.invoice.billing.dto.InvoiceItemDTO;
import com.invoice.billing.dto.InvoiceRequestDTO;
import com.invoice.billing.entity.*;
import com.invoice.billing.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
public class InvoiceService {

    private final InvoiceRepository invoiceRepository;
    private final CompanyRepository companyRepository;
    private final CustomerRepository customerRepository;

    public Invoice createInvoice(InvoiceRequestDTO dto) {

        Company company = companyRepository.findById(dto.getCompanyId())
                .orElseThrow(() -> new RuntimeException("Company not found"));

        Customer customer = customerRepository.findById(dto.getCustomerId())
                .orElseThrow(() -> new RuntimeException("Customer not found"));

        Invoice invoice = new Invoice();
        invoice.setInvoiceNumber(dto.getInvoiceNumber());
        invoice.setInvoiceDate(dto.getInvoiceDate());
        invoice.setDueDate(dto.getDueDate());
        invoice.setPaymentTerms(dto.getPaymentTerms());
        invoice.setCompany(company);
        invoice.setCustomer(customer);

        BigDecimal subtotal = BigDecimal.ZERO;
        List<InvoiceItem> invoiceItems = new ArrayList<>();

        for (InvoiceItemDTO dtoItem : dto.getItems()) {

            InvoiceItem item = new InvoiceItem();
            item.setDescription(dtoItem.getDescription());
            item.setHsnCode(dtoItem.getHsnCode());
            item.setQuantity(dtoItem.getQuantity());
            item.setUnitPrice(dtoItem.getUnitPrice());

            BigDecimal amount =
                    dtoItem.getUnitPrice().multiply(BigDecimal.valueOf(dtoItem.getQuantity()));

            item.setAmount(amount);
            item.setInvoice(invoice);

            subtotal = subtotal.add(amount);
            invoiceItems.add(item);
        }

        BigDecimal freight = dto.getFreight() != null ? dto.getFreight() : BigDecimal.ZERO;
        BigDecimal cgst = subtotal.multiply(BigDecimal.valueOf(0.09));
        BigDecimal sgst = subtotal.multiply(BigDecimal.valueOf(0.09));
        BigDecimal grandTotal = subtotal.add(freight).add(cgst).add(sgst);

        invoice.setSubtotal(subtotal);
        invoice.setFreight(freight);
        invoice.setCgst(cgst);
        invoice.setSgst(sgst);
        invoice.setGrandTotal(grandTotal);
        invoice.setItems(invoiceItems);

        return invoiceRepository.save(invoice);
    }

    public List<Invoice> getAllInvoices() {
        return invoiceRepository.findAll();
    }
    public Invoice getInvoiceById(Long id) {
        return invoiceRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Invoice not found with id: " + id));
    }
    public void deleteInvoice(Long id) {
        invoiceRepository.deleteById(id);
    }


}
