Multi-API Discovery Dashboard

Description
This project is a dynamic web application designed to practice modern JavaScript techniques, including asynchronous programming, DOM manipulation, and nested API fetching. The dashboard allows users to search across multiple data sources, including the Star Wars universe and The Movie Database (TMDB), providing a centralized hub for media and lore exploration.

Key Features
Dynamic Search: Users can switch between different categories (People, Planets, Films, Vehicles) to query the Star Wars API (SWAPI).

Media Integration: Integrated TMDB API to fetch real-time movie data, including high-resolution posters and release information.

Nested Fetching: Implemented logic to "follow" API resource links, converting raw URLs (like homeworld links) into readable data through secondary fetch requests.

Modern JavaScript (ES6+): Utilizes arrow functions, template literals, and destructuring for clean, maintainable code.

Responsive UI: A clean interface that dynamically updates the DOM without page refreshes.

Technologies Used
HTML5 & CSS3: Semantic structure and custom styling for a professional look.

JavaScript (ES6+): Core logic, including Async/Await for handling API promises.

TMDB API: For movie posters and cinematic metadata.

SWAPI.tech: For Star Wars character and world data.

Challenges & Solutions
The "Scavenger Hunt" Fetching
One of the main challenges was handling "relational" data in SWAPI. For example, the People endpoint returns a URL for a character's homeworld rather than the name.

Solution: Developed a reusable helper function, getNameFromUrl(), which performs a secondary fetch to resolve these links into human-readable strings before rendering them to the UI.

Image Path Reconstruction
TMDB provides partial image paths (e.g., /path.jpg) rather than full URLs.

Solution: Implemented string interpolation to combine the TMDB base URL, specific size parameters (w500), and the API's path to correctly display movie posters.
