package com.project.novintix.citizen.service;

import com.project.novintix.auth.entity.User;
import com.project.novintix.auth.repository.UserRepository;
import com.project.novintix.citizen.dto.CitizenProfileRequest;
import com.project.novintix.citizen.dto.CitizenResponse;
import com.project.novintix.citizen.entity.Citizen;
import com.project.novintix.citizen.repository.CitizenRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class CitizenServiceImpl implements CitizenService {

    private final CitizenRepository citizenRepository;
    private final UserRepository userRepository;

    @Override
    public CitizenResponse createProfile(String userEmail,
                                         CitizenProfileRequest request) {

        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (citizenRepository.findByUser(user).isPresent()) {
            throw new RuntimeException("Profile already exists");
        }

        if (citizenRepository.existsByNationalId(request.getNationalId())) {
            throw new RuntimeException("National ID already exists");
        }

        Citizen citizen = Citizen.builder()
                .user(user)
                .fullName(request.getFullName())
                .nationalId(request.getNationalId())
                .mobileNumber(request.getMobileNumber())
                .dateOfBirth(request.getDateOfBirth())
                .currentAddress(request.getCurrentAddress())
                .profileCompleted(false)
                .build();

        citizenRepository.save(citizen);

        return CitizenResponse.builder()
                .id(citizen.getId())
                .fullName(citizen.getFullName())
                .nationalId(citizen.getNationalId())
                .mobileNumber(citizen.getMobileNumber())
                .dateOfBirth(citizen.getDateOfBirth())
                .currentAddress(citizen.getCurrentAddress())
                .profileCompleted(citizen.isProfileCompleted())
                .build();
    }

    @Override
    public CitizenResponse getMyProfile(String userEmail) {

        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Citizen citizen = citizenRepository.findByUser(user)
                .orElseThrow(() -> new RuntimeException("Profile not found"));

        return CitizenResponse.builder()
                .id(citizen.getId())
                .fullName(citizen.getFullName())
                .nationalId(citizen.getNationalId())
                .mobileNumber(citizen.getMobileNumber())
                .dateOfBirth(citizen.getDateOfBirth())
                .currentAddress(citizen.getCurrentAddress())
                .profileCompleted(citizen.isProfileCompleted())
                .build();
    }

    @Override
    public boolean isProfileCompleted(String userEmail) {

        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Citizen citizen = citizenRepository.findByUser(user)
                .orElseThrow(() -> new RuntimeException("Profile not found"));

        return citizen.isProfileCompleted();
    }

}