package com.lolingcre.backend.event.mapper;

import com.lolingcre.backend.event.dto.EventDto;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.time.OffsetDateTime;
import java.util.List;

@Mapper
public interface EventMapper {
    List<EventDto> findAllEvents();

    List<EventDto> findEventsByMonth(
            @Param("rangeStartAt") OffsetDateTime rangeStartAt,
            @Param("rangeEndAt") OffsetDateTime rangeEndAt
    );
}
