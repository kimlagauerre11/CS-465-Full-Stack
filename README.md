# CS-465-Full-Stack
CS-465 Full Stack Development using the MEAN Stack

## Architecture
For this project, I used Express, HTML, JavaScript, and Angular to build the web application. Express handles the customer-facing website using routes, controllers, and Handlebars templates. JavaScript helps the application process information and display trip details. Angular is used for the admin side as a single-page application (SPA). It allows an admin to view, add, and edit trips without reloading the entire page. Both sides use the same backend, but they serve different purposes.

I used MongoDB because it is a NoSQL database that stores information as documents. This works well for travel packages because each trip has several fields, such as the destination, price, and travel dates. Mongoose helps connect MongoDB to the Express server and keeps the trip information organized. The database allows both the customer website and the admin application to access the same trip information.

## Functionality

JSON and JavaScript are different, but they work together. JavaScript is a programming language used to build the application and handle its functions. JSON is a format used to store and exchange data. In Travlr, the Express API sends trip information as JSON. Angular reads that information and displays it on the admin page. This allows the frontend and backend to share data.

I also refactored code throughout the project. I changed the original static HTML pages into Handlebars templates so I did not have to repeat the same code on every page. I organized the Express application using routes and controllers. On the Angular side, I created reusable components for displaying trips and forms for adding and editing them. This made the code easier to organize, update, and maintain. If I need to change something in a shared component, I can update it in one place instead of making the same change several times.

## Testing

I tested the application using the browser and Postman. API endpoints are URLs that allow the frontend to send requests to the backend. Different HTTP methods have different purposes. GET retrieves trip information, POST adds new information, PUT updates existing information, and DELETE removes it. I used these methods to check that the application could save and retrieve data from MongoDB.

Adding security made testing more involved. I had to make sure the login worked and that the API only allowed authorized users to make changes. When I tested a request without a token, the server returned 401 Unauthorized. I received the same response when the token was invalid. With a valid token, the server allowed the request. This helped me understand why testing both successful and unsuccessful requests is important.

## Reflection

This course helped me better understand how the different parts of a web application work together. Before this project, I had worked with programming and databases, but building a full stack application gave me more hands-on experience. I learned how to use Express, Angular, Node.js, and MongoDB in one project. I also gained experience using GitHub, testing API endpoints with Postman, and troubleshooting errors.

My professional goal is to continue developing my technical skills and move further into software development and testing. This course helped me improve my problem-solving skills and understand how to test an application from both the frontend and backend. I feel more confident reading code, finding errors, and understanding how changes in one part of an application can affect another. These are skills I can use as I continue working toward a career in IT.

