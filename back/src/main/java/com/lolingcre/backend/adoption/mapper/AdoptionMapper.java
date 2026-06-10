package com.lolingcre.backend.adoption.mapper;

import com.lolingcre.backend.adoption.dto.AdoptionDto;
import org.apache.ibatis.annotations.Mapper;

import java.util.List;

@Mapper
public interface AdoptionMapper {
    List<AdoptionDto> findAllAdoptions();
}
