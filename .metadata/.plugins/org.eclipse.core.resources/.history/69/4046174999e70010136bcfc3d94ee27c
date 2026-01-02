package com.invoice.billing.controller;

import com.invoice.billing.entity.Company;
import com.invoice.billing.repository.CompanyRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.nio.file.Files;
import java.nio.file.Path;

@RestController
@RequestMapping("/api/company")
@RequiredArgsConstructor
@CrossOrigin
public class CompanyController {

    private final CompanyRepository companyRepository;

    @PostMapping("/{id}/logo")
    public Company uploadLogo(
            @PathVariable Long id,
            @RequestParam("file") MultipartFile file
    ) throws Exception {

        Company company = companyRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Company not found"));

        String uploadDir = "uploads/";
        new File(uploadDir).mkdirs();

        String filePath = uploadDir + file.getOriginalFilename();
        Files.write(Path.of(filePath), file.getBytes());

        company.setLogoPath(filePath);
        return companyRepository.save(company);
    }
}
