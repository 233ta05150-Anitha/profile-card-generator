
package com.example.profile_card_generator.service;

import com.example.profile_card_generator.model.Profile;
import org.springframework.stereotype.Service;

@Service
public class ProfileService {

    public Profile createProfile(Profile profile) {

        // Validate name
        if (profile.getName() == null ||
            profile.getName().trim().isEmpty()) {

            throw new IllegalArgumentException(
                "Name is required"
            );
        }

        // Validate bio
        if (profile.getBio() == null ||
            profile.getBio().trim().isEmpty()) {

            throw new IllegalArgumentException(
                "Bio is required"
            );
        }

        // Maximum bio length
        if (profile.getBio().length() > 200) {

            throw new IllegalArgumentException(
                "Bio must not exceed 200 characters"
            );
        }

        // Validate image URL
        if (profile.getImageUrl() == null ||
            !profile.getImageUrl(). trim().startsWith("https://")) {

            throw new IllegalArgumentException(
                "Image URL must start with https://"
            );
        }

        return profile;
    }
}
