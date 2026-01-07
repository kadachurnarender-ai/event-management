package com.eventmanagement.service;

import com.eventmanagement.model.Registration;
import com.eventmanagement.repository.RegistrationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class RegistrationService {

    @Autowired
    private RegistrationRepository registrationRepository;

    public Registration registerUser(Registration registration) {
        // TODO: Check if event has available seats (Requires EventService interaction)
        // For now, just save
        return registrationRepository.save(registration);
    }

    public List<Registration> getRegistrationsForEvent(Long eventId) {
        return registrationRepository.findByEventId(eventId);
    }
}
