# Profile Card Generator

A simple web application that allows users to create a personal profile card by entering their name, bio, and profile image URL.

## Features

- Create a profile card using a form.
- Java Spring Boot backend integration.
- Validate required fields.
- Restrict bio to 200 characters.
- Accept only HTTPS image URLs.
- Display clear validation error messages.
- Safely display user input without executing HTML.

## Technologies Used

- Java 21
- Spring Boot
- Spring Web
- HTML
- CSS
- JavaScript
- Maven

## Project Structure

```text
profile-card-generator/
├── src/
│   └── main/
│       ├── java/
│       │   └── com/example/profile_card_generator/
│       │       ├── controller/
│       │       ├── model/
│       │       └── service/
│       └── resources/
│           ├── application.properties
│           └── static/
│               ├── index.html
│               ├── style.css
│               └── script.js
├── pom.xml
└── README.md
```

## How to Run

1. Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

2. Open the project folder in VS Code.

3. Run the Spring Boot application:

```powershell
.\mvnw.cmd spring-boot:run
```

4. Open the application in your browser:

```text
http://localhost:8081/
```

## Validation

The application checks:

- Name is required.
- Bio is required.
- Bio must not exceed 200 characters.
- Image URL must start with `https://`.

## Author

Anitha Nagathota