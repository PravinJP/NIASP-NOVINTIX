package com.project.novintix.auth.dto;

import com.project.novintix.enums.Role;
import lombok.*;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class LoginResponse {

    private String token;

    private String email;



    private Role role;

}