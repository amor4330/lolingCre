package com.lolingcre.backend.event.controller;

import com.lolingcre.backend.event.dto.EventDto;
import com.lolingcre.backend.event.service.EventService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.test.web.servlet.MockMvc;

import java.time.OffsetDateTime;
import java.util.List;

import static org.hamcrest.Matchers.hasSize;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(EventController.class)
class EventControllerTest {
    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private EventService eventService;

    @Test
    void getEventReturnsAllEventListWhenMonthIsNotRequested() throws Exception {
        EventDto event = new EventDto();
        event.setName("Spring Sale");
        event.setVenue("LolingCre");
        event.setStartAt(OffsetDateTime.parse("2026-06-10T10:00:00+09:00"));
        event.setEndAt(OffsetDateTime.parse("2026-06-12T20:00:00+09:00"));
        event.setDescription("Hidden from response");
        event.setLinkUrl("https://example.com/events/spring-sale");
        event.setIsActive(true);

        when(eventService.findAllEvents()).thenReturn(List.of(event));

        mockMvc.perform(get("/event"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(1)))
                .andExpect(jsonPath("$[0].name").value("Spring Sale"))
                .andExpect(jsonPath("$[0].venue").value("LolingCre"))
                .andExpect(jsonPath("$[0].startAt").value("2026-06-10T10:00:00+09:00"))
                .andExpect(jsonPath("$[0].endAt").value("2026-06-12T20:00:00+09:00"))
                .andExpect(jsonPath("$[0].description").doesNotExist())
                .andExpect(jsonPath("$[0].linkUrl").doesNotExist())
                .andExpect(jsonPath("$[0].isActive").doesNotExist());
    }

    @Test
    void getEventReturnsMonthlyEventListWhenMonthIsRequested() throws Exception {
        EventDto event = new EventDto();
        event.setName("Spring Sale");
        event.setVenue("LolingCre");
        event.setStartAt(OffsetDateTime.parse("2026-06-10T10:00:00+09:00"));
        event.setEndAt(OffsetDateTime.parse("2026-06-12T20:00:00+09:00"));

        when(eventService.findEventsByMonth(2026, 6)).thenReturn(List.of(event));

        mockMvc.perform(get("/event")
                        .param("year", "2026")
                        .param("month", "6"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(1)))
                .andExpect(jsonPath("$[0].name").value("Spring Sale"))
                .andExpect(jsonPath("$[0].venue").value("LolingCre"))
                .andExpect(jsonPath("$[0].startAt").value("2026-06-10T10:00:00+09:00"))
                .andExpect(jsonPath("$[0].endAt").value("2026-06-12T20:00:00+09:00"))
                .andExpect(jsonPath("$[0].description").doesNotExist())
                .andExpect(jsonPath("$[0].linkUrl").doesNotExist())
                .andExpect(jsonPath("$[0].isActive").doesNotExist());

        verify(eventService).findEventsByMonth(2026, 6);
    }

    @Test
    void getEventReturnsBadRequestWhenOnlyYearIsRequested() throws Exception {
        mockMvc.perform(get("/event").param("year", "2026"))
                .andExpect(status().isBadRequest());
    }
}
