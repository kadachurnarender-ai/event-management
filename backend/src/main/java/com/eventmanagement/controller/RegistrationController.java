package com.eventmanagement.controller;

import com.eventmanagement.model.Registration;
import com.eventmanagement.service.RegistrationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/registrations")
@CrossOrigin(origins = "*")
public class RegistrationController {

    @Autowired
    private RegistrationService registrationService;

    @PostMapping
    public Registration register(@RequestBody Registration registration) {
        return registrationService.registerUser(registration);
    }

    @GetMapping("/{eventId}")
    public List<Registration> getRegistrations(@PathVariable Long eventId) {
        return registrationService.getRegistrationsForEvent(eventId);
    }
}
