package com.lolingcre.backend.adoption.controller;

import com.lolingcre.backend.adoption.dao.AdoptionResponse;
import com.lolingcre.backend.adoption.dto.AdoptionDto;
import com.lolingcre.backend.adoption.service.AdoptionService;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/adoption")
@RequiredArgsConstructor
public class AdoptionController {

    private final AdoptionService service;

    @GetMapping
    public ResponseEntity<List<AdoptionResponse>> getAll(){
        List<AdoptionResponse> adoptions = service.findAllAdoptions().stream()
                .map(AdoptionController::toResponse)
                .toList();

        return ResponseEntity.ok(adoptions);
    }

    private static AdoptionResponse toResponse(AdoptionDto dto) {
        return new AdoptionResponse(
            dto.getMorph_name(),
            dto.getName(),
            dto.getHatchDt(),
            dto.getGender(),
            dto.getPrice(),
            dto.getStatus(),
            dto.getDescription(),
            dto.getSoldAt(),
            dto.getGrowth()
        );

    }
}
