package com.project.novintix.governmentrecord.controller;

import com.project.novintix.governmentrecord.entity.GovernmentRecord;
import com.project.novintix.governmentrecord.service.GovernmentRecordService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/government-record")
@RequiredArgsConstructor
public class GovernmentRecordController {

    private final GovernmentRecordService governmentRecordService;

    @GetMapping("/{citizenId}")
    public ResponseEntity<GovernmentRecord> getGovernmentRecord(
            @PathVariable Long citizenId
    ) {

        return ResponseEntity.ok(
                governmentRecordService.getGovernmentRecord(citizenId)
        );

    }

}