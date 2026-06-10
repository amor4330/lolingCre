package com.lolingcre.backend.adoption.dao;

import jdk.jfr.DataAmount;
import lombok.*;
import org.apache.ibatis.annotations.ConstructorArgs;

import java.time.LocalDate;

@Getter @Setter
@AllArgsConstructor
public class AdoptionResponse {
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
