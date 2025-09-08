Hi, Vedika this side.

* Approach followed =>

I followed a modular and component-based approach to build the Weather Chat Application using React with Vite for fast development and bundling. The application was designed to mimic a chat interface where users can type weather-related queries, and the bot responds with appropriate weather information.

# Project Setup: Initialized the project with Vite for a lightweight, fast, and developer-friendly setup.

# Component Structure: Broke down the UI into reusable components such as Chat, Message, and InputBox for better organization and maintainability.

# Chat Flow: Implemented a simple conversation flow where user input is captured, processed, and displayed alongside simulated agent/bot responses.

# Styling: Used a responsive, mobile-first design with CSS to ensure a clean and intuitive chat experience.

# Enhancements: Added features like text highlighting, importing assets from the public/ folder, and sound notifications for bot messages to improve interactivity.

This approach ensured a scalable, readable, and user-friendly application while keeping the development process simple and efficient.


The entire application is kept simple considering the basic UI chat window as whole component and with few components to avoid complex prop management to ensure efficient debugging.

* So we have got two major components here.
1. ChatWindow
2. Message (individual messgage bubble)

🚀 Flow explained: 
So when rendering of the webpage starts, index.html is hit => main => app => 
app imports ChatWindow component.

Chat window creates the, header with top controls, a window and input box with send button.
I have ensured UX feedback to user on his/her actions (displayed messages for next actions) wherever necessary.

🚀 Following are the features implemented :

1. Clear Chat
2. Export Chat
3. Search within chat
4. Light/ Dark mode toggling
5. Incoming Message sound
6. Disabled send when Agent is responding.
7. Error handling for : Discontinued Network connectivity.
8. Tool tips for clear, export and toggle funtions
9. Empty message send, clear chat , export chat handled
10. Long messages input handled (max 500 characters allowed) 
11. Aesthetics (background image, logo, title, icons with tooltip) given to ensure beautiful look.

* Known Limitations / Areas of Improvement

* State Management: Currently uses local component state; could be improved with a global state management solution (e.g., Context API or Redux) for scalability.

* Testing: No automated testing; adding unit and integration tests using Jest would have improved testing speed.

* Scalability: The architecture is suitable for small projects; for larger use cases, a more layered structure (services, hooks, utilities) would be beneficial. 
* Scalability of Logic – Current structure works for a single weather agent; adding multiple agents or extending functionality would require refactoring.

* Extensibility: Business logic and UI are somewhat coupled; separating them would make it easier to extend features in the future.







