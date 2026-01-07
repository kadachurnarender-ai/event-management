package com.eventmanagement.controller;

import com.eventmanagement.model.Admin;
import com.eventmanagement.payload.request.LoginRequest;
import com.eventmanagement.payload.response.JwtResponse;
import com.eventmanagement.repository.AdminRepository;
import com.eventmanagement.security.JwtUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/auth")
public class AuthController {
    @Autowired
    AuthenticationManager authenticationManager;

    @Autowired
    AdminRepository adminRepository;

    @Autowired
    PasswordEncoder encoder;

    @Autowired
    JwtUtils jwtUtils;

    @PostMapping("/signin")
    public ResponseEntity<?> authenticateUser(@RequestBody LoginRequest loginRequest) {

        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(loginRequest.getUsername(), loginRequest.getPassword()));

        SecurityContextHolder.getContext().setAuthentication(authentication);
        String jwt = jwtUtils.generateJwtToken(authentication);

        UserDetails userDetails = (UserDetails) authentication.getPrincipal();
        // Find admin by username to get ID (UserDetails doesn't have it by default
        // unless custom impl)
        // Here we just use the repo again or cast if we had CustomUserDetails
        Admin admin = adminRepository.findByUsername(userDetails.getUsername()).orElseThrow();

        return ResponseEntity.ok(new JwtResponse(jwt,
                admin.getId(),
                admin.getUsername()));
    }

    // Endpoint to create initial admin (for setup purposes)
    @PostMapping("/signup")
    public ResponseEntity<?> registerUser(@RequestBody LoginRequest signUpRequest) {
        if (adminRepository.findByUsername(signUpRequest.getUsername()).isPresent()) {
            return ResponseEntity
                    .badRequest()
                    .body("Error: Username is already taken!");
        }

        // Create new user's account
        Admin user = new Admin(signUpRequest.getUsername(),
                encoder.encode(signUpRequest.getPassword()));

        adminRepository.save(user);

        return ResponseEntity.ok("User registered successfully!");
    }
}
