package com.project.novintix.auth.service;

import com.project.novintix.auth.dto.LoginRequest;
import com.project.novintix.auth.dto.LoginResponse;
import com.project.novintix.auth.dto.RegisterRequest;

public interface AuthService {

    LoginResponse register(RegisterRequest request);

    LoginResponse login(LoginRequest request);

}