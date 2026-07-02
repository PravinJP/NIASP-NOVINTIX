package com.project.novintix.governmentrecord.service;

import com.project.novintix.governmentrecord.entity.GovernmentRecord;

public interface GovernmentRecordService {

    GovernmentRecord getGovernmentRecord(Long citizenId);

}