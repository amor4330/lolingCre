package com.lolingcre.backend.adoption.dto;

import lombok.Data;

import java.time.LocalDate;

@Data
public class AdoptionDto {
    String morph_name;
    String name;
    LocalDate hatchDt;
    String gender;
    String price;
    String status;
    String description;
    LocalDate soldAt;
    String growth;
}
