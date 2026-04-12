Architecture

In this project, I worked with three different types of frontend development: Express HTML pages, JavaScript, and an Angular single page application. The Express HTML pages were used for the customer facing side of the Travlr website. These pages were rendered on the server using templates and sent to the browser, which made them simple but less dynamic. JavaScript was used to add interactivity and handle data being passed between the frontend and backend.

The Angular SPA was used for the administrative side of the application. Unlike the Express pages, the SPA runs entirely in the browser and dynamically updates the page without needing to reload. This makes the user experience faster and more responsive. However, it also required more structure and organization compared to the simpler Express setup.

The backend used MongoDB, which is a NoSQL database. MongoDB was a good choice because it stores data in a flexible JSON like format, which matches well with how data is handled in JavaScript. Since the application was already using JavaScript on both the frontend and backend, using MongoDB made it easier to store and retrieve data without needing complex transformations like you would with a relational database.

Functionality

JSON is a lightweight data format used to store and transfer data, while JavaScript is a programming language. Even though JSON looks similar to JavaScript objects, it is strictly used for data representation. In this project, JSON acted as the bridge between the frontend and backend. The backend API returned data in JSON format, and the frontend used that data to display trips and manage admin functionality.

During the full stack process, I refactored code multiple times to improve functionality and efficiency. One example was separating the application into different layers, such as moving API routes into their own structure and organizing the frontend into components. This made the code easier to manage and debug.

Reusable UI components in Angular were another major improvement. Instead of rewriting code for each feature, I was able to create components that could be reused across the admin interface. The benefit of this is cleaner code, easier updates, and better scalability if the application were to grow in the future.

Testing

Testing in a full stack application involves verifying that API endpoints correctly handle requests and return the expected data. Methods such as GET and POST were used to retrieve and send data between the client and server. Endpoints were tested using tools like Postman to ensure they were working properly before connecting them to the frontend.

Security added another layer of complexity to testing. Once authentication was introduced, it was necessary to verify that only authorized users could access certain endpoints. This meant testing login functionality, validating tokens, and confirming that protected routes were not accessible without proper authentication. Understanding how methods, endpoints, and security work together was an important part of building a reliable application.

Reflection

This course has helped me better understand how all parts of a full stack application connect, from the frontend interface to the backend API and database. Before this course, I had some experience with basic web development, but I did not fully understand how everything worked together in a complete system.

I developed skills in using Node.js, Express, MongoDB, and Angular, as well as working with APIs and JSON data. I also gained experience with structuring applications, debugging issues, and testing endpoints. These are all skills that are directly relevant to roles in software development and IT support.

Overall, this course has made me a more well rounded candidate by giving me hands on experience building and securing a full stack application. It has also helped build my confidence in working with modern web technologies, which will be important as I continue pursuing a career in the field.
