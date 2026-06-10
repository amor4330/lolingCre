package com.lolingcre.backend.event.controller;

import com.lolingcre.backend.event.dto.EventDto;
import com.lolingcre.backend.event.service.EventService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import java.time.OffsetDateTime;
import java.util.List;

import static org.springframework.http.HttpStatus.BAD_REQUEST;

@RestController
@RequestMapping("/event")
@RequiredArgsConstructor
public class EventController {
    private final EventService eventService;

    public record EventRes(
            String name, String venue, OffsetDateTime startAt, OffsetDateTime endAt
    ){}

    @GetMapping
    public ResponseEntity<List<EventRes>> getEvent(
            @RequestParam(required = false) Integer year,
            @RequestParam(required = false) Integer month
    ) {
        if ((year == null) != (month == null)) {
            throw new ResponseStatusException(BAD_REQUEST, "year and month must be provided together");
        }

        List<EventDto> eventDtos = year == null
                ? eventService.findAllEvents()
                : eventService.findEventsByMonth(year, month);

        List<EventRes> events = eventDtos.stream()
                .map(EventController::toResponse)
                .toList();

        return ResponseEntity.ok(events);
    }

    private static EventRes toResponse(EventDto event) {
        return new EventRes(
                event.getName(),
                event.getVenue(),
                event.getStartAt(),
                event.getEndAt()
        );
    }
}
