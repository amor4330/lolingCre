package com.lolingcre.backend.adoption.service;

import com.lolingcre.backend.adoption.dto.AdoptionDto;
import com.lolingcre.backend.adoption.mapper.AdoptionMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class AdoptionService {
    private final AdoptionMapper mapper;

    public List<AdoptionDto> findAllAdoptions(){
        return mapper.findAllAdoptions();
    }
}

