package com.lolingcre.backend.event.service;

import com.lolingcre.backend.event.dto.EventDto;
import com.lolingcre.backend.event.mapper.EventMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.OffsetDateTime;
import java.time.ZoneOffset;
import java.util.List;

@Service
@RequiredArgsConstructor
public class EventService {
    private final EventMapper eventMapper;

    public List<EventDto> findAllEvents() {
        return eventMapper.findAllEvents();
    }

    public List<EventDto> findEventsByMonth(int year, int month) {
        OffsetDateTime rangeStartAt = OffsetDateTime.of(year, month, 1, 0, 0, 0, 0, ZoneOffset.ofHours(9));
        OffsetDateTime rangeEndAt = rangeStartAt.plusMonths(1);

        return eventMapper.findEventsByMonth(rangeStartAt, rangeEndAt);
    }
}
