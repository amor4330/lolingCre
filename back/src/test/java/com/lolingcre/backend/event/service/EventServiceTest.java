package com.lolingcre.backend.event.service;

import com.lolingcre.backend.event.dto.EventDto;
import com.lolingcre.backend.event.mapper.EventMapper;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.time.OffsetDateTime;
import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class EventServiceTest {
    @Mock
    private EventMapper eventMapper;

    @InjectMocks
    private EventService eventService;

    @Test
    void findAllEventsReturnsMapperResult() {
        EventDto event = new EventDto();
        event.setName("Spring Sale");

        when(eventMapper.findAllEvents()).thenReturn(List.of(event));

        List<EventDto> result = eventService.findAllEvents();

        assertThat(result).containsExactly(event);
        verify(eventMapper).findAllEvents();
    }

    @Test
    void findEventsByMonthReturnsMapperResult() {
        EventDto event = new EventDto();
        event.setName("Spring Sale");
        event.setVenue("LolingCre");
        event.setStartAt(OffsetDateTime.parse("2026-06-10T10:00:00+09:00"));
        event.setEndAt(OffsetDateTime.parse("2026-06-12T20:00:00+09:00"));

        OffsetDateTime rangeStartAt = OffsetDateTime.parse("2026-06-01T00:00:00+09:00");
        OffsetDateTime rangeEndAt = OffsetDateTime.parse("2026-07-01T00:00:00+09:00");
        when(eventMapper.findEventsByMonth(rangeStartAt, rangeEndAt)).thenReturn(List.of(event));

        List<EventDto> result = eventService.findEventsByMonth(2026, 6);

        assertThat(result).containsExactly(event);
        verify(eventMapper).findEventsByMonth(rangeStartAt, rangeEndAt);
    }
}
