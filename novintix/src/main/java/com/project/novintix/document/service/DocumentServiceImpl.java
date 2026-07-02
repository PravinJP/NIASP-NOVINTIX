package com.project.novintix.document.service;

import com.project.novintix.auth.entity.User;
import com.project.novintix.auth.repository.UserRepository;
import com.project.novintix.citizen.entity.Citizen;
import com.project.novintix.citizen.repository.CitizenRepository;
import com.project.novintix.document.dto.DocumentResponse;
import com.project.novintix.document.entity.Document;
import com.project.novintix.document.repository.DocumentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.io.IOException;

@Service
@RequiredArgsConstructor
public class DocumentServiceImpl implements DocumentService {

    private final DocumentRepository documentRepository;
    private final CitizenRepository citizenRepository;
    private final UserRepository userRepository;

    @Value("${file.upload-dir}")
    private String uploadDir;

    @Override
    public DocumentResponse uploadDocuments(
            String userEmail,
            MultipartFile passport,
            MultipartFile pan,
            MultipartFile drivingLicense,
            MultipartFile voterId,
            MultipartFile addressProof) {

        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Citizen citizen = citizenRepository.findByUser(user)
                .orElseThrow(() -> new RuntimeException("Citizen not found"));

        Document document = documentRepository.findByCitizen(citizen)
                .orElse(new Document());

        document.setCitizen(citizen);

        document.setPassport(saveFile(passport));
        document.setPan(saveFile(pan));
        document.setDrivingLicense(saveFile(drivingLicense));
        document.setVoterId(saveFile(voterId));
        document.setAddressProof(saveFile(addressProof));

        documentRepository.save(document);

        citizen.setProfileCompleted(true);
        citizenRepository.save(citizen);

        return DocumentResponse.builder()
                .passport(document.getPassport())
                .pan(document.getPan())
                .drivingLicense(document.getDrivingLicense())
                .voterId(document.getVoterId())
                .addressProof(document.getAddressProof())
                .build();
    }

    @Override
    public DocumentResponse getDocuments(String userEmail) {

        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Citizen citizen = citizenRepository.findByUser(user)
                .orElseThrow(() -> new RuntimeException("Citizen not found"));

        Document document = documentRepository.findByCitizen(citizen)
                .orElseThrow(() -> new RuntimeException("Documents not found"));

        return DocumentResponse.builder()
                .passport(document.getPassport())
                .pan(document.getPan())
                .drivingLicense(document.getDrivingLicense())
                .voterId(document.getVoterId())
                .addressProof(document.getAddressProof())
                .build();
    }

    private String saveFile(MultipartFile file) {

        if (file == null || file.isEmpty()) {
            return null;
        }

        try {

            File directory = new File(uploadDir);

            if (!directory.exists()) {
                directory.mkdirs();
            }

            String fileName = System.currentTimeMillis() + "_" + file.getOriginalFilename();

            File destination = new File(directory, fileName);

            file.transferTo(destination);

            return destination.getAbsolutePath();

        } catch (IOException e) {
            throw new RuntimeException("Failed to upload file");
        }

    }

}