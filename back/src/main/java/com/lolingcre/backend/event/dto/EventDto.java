package com.lolingcre.backend.event.dto;

import lombok.Getter;
import lombok.Setter;
import lombok.ToString;

import java.time.OffsetDateTime;

@Getter
@Setter
@ToString
public class EventDto {
    private String name;
    private String venue;
    private OffsetDateTime startAt;
    private OffsetDateTime endAt;
    private String description;
    private String linkUrl;
    private Boolean isActive;
}
