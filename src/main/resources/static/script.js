
const profileForm = document.getElementById("profileForm");
const errorMessage = document.getElementById("errorMessage");
const profileCard = document.getElementById("profileCard");

profileForm.addEventListener("submit", async function (event) {

    event.preventDefault();

    // Get form values
    const name = document.getElementById("name").value.trim();
    const bio = document.getElementById("bio").value.trim();
    const imageUrl = document.getElementById("imageUrl").value.trim();

    // Clear previous messages and card
    errorMessage.textContent = "";
    profileCard.replaceChildren();

    // Frontend validation
    if (!name || !bio || !imageUrl) {
        errorMessage.textContent = "All fields are required.";
        return;
    }

    if (bio.length > 200) {
        errorMessage.textContent = "Bio must not exceed 200 characters.";
        return;
    }

    if (!imageUrl.startsWith("https://")) {
        errorMessage.textContent = "Image URL must start with https://";
        return;
    }

    // Prepare profile data
    const profileData = {
        name: name,
        bio: bio,
        imageUrl: imageUrl
    };

    try {

        // Send POST request to Java backend
        const response = await fetch("/profile", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(profileData)
        });

        const data = await response.json();

        // Handle backend errors
        if (!response.ok) {
            errorMessage.textContent =
                data.message || "Something went wrong.";
            return;
        }

        // Create profile card
        const card = document.createElement("div");
        card.className = "profile-card";

        const image = document.createElement("img");
        image.src = data.imageUrl;
        image.alt = "Profile picture";

        const heading = document.createElement("h2");
        heading.textContent = data.name;

        const description = document.createElement("p");
        description.textContent = data.bio;

        card.appendChild(image);
        card.appendChild(heading);
        card.appendChild(description);

        profileCard.appendChild(card);

    } catch (error) {
        errorMessage.textContent =
            "Unable to connect to the server. Please try again.";
    }
});