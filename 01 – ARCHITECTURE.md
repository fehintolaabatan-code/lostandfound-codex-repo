01 – SYSTEM ARCHITECTURE

Project: Babcock University Main Campus Lost and Found System

1. Architectural Layers and Steps

For our Babcock University Main Campus Lost and Found System, we decided to use a three-tier architecture. We chose this architecture because it will make the system easier to organise, develop and maintain. It also allows us to separate the different parts of the system according to what they are expected to do.

The architecture consists of three main layers:

1. Presentation Layer (Frontend)

This is the part of the system that students and administrators will interact with. It provides the pages and features that users need to access the system. Some of these include registration, login, reporting lost or found items, searching for items, submitting claims and checking notifications.

We will use HTML, CSS and JavaScript to develop this part of the system.

2. Application Layer (Backend)

This layer handles the operations that take place behind the scenes. It receives requests from the frontend, checks the information provided by users, processes requests and communicates with the database.

It will also handle user accounts, item reports, ownership claims, notifications and administrator activities.

We will use JavaScript with Node.js and Express.js to develop the backend.

3. Data Layer (Database)

This layer is responsible for storing and managing the information used by the system. It will keep records of student accounts, lost and found item reports, ownership claims, notifications and administrator activities.

We have chosen MongoDB as our database because it works well with JavaScript applications and allows us to store information in a flexible and organised way.

Steps Involved in How the System Works

The system will follow these steps when a student uses it:

1. A student opens the Lost and Found website.
2. The student registers or logs into their account using their Babcock University school email address.
3. The student can report an item they have lost or an item they have found.
4. The information entered by the student is sent from the frontend to the backend.
5. The backend checks the information to make sure it is complete and valid.
6. If the information is correct, the backend sends it to the database for storage.
7. Other registered students can search for reported items using keywords and filters.
8. If a student finds a possible match, they can submit a claim to show that the item belongs to them.
9. The administrator reviews the claim and verifies ownership before approving or rejecting it.
10. Once the item has been successfully returned, the administrator updates its status in the system.
11. The student receives notifications about important updates through the website or email.

2. Components of the Backend

The backend will consist of different components, with each one responsible for handling a particular function of the system.

1. User Authentication and Management

This component will handle student registration and login. It will ensure that only registered Babcock University students can access the main features of the system. It will also manage user accounts and administrator permissions.

2. Item Management

This component will handle the reporting of lost and found items. It will allow students to submit item details, upload pictures and update their reports where permitted. It will also manage the information stored for each item.

3. Search and Filtering

This component will help students find their missing belongings more easily. It will allow them to search using item names or keywords and filter results by category, location, date and status.

4. Claim Management

This component will handle ownership claims submitted by students who believe that a reported item belongs to them. It will allow administrators to review claims, verify ownership and approve or reject requests before an item is returned.

5. Notification Management

This component will keep students informed about important activities on the platform. It will send notifications when there are possible item matches, claim updates or other important changes. Notifications will be available both in the system and through email.

6. Administrator Management

This component will give authorised administrators access to the management functions of the system. They will be able to view reports, manage student accounts, review claims, remove false or inappropriate reports and update item statuses.

7. Database Management

This component will manage the connection between the backend and MongoDB. It will handle the saving, retrieving and updating of information whenever a student or administrator performs an activity on the platform.

3. Why We Chose These Technologies

We selected these technologies because they are suitable for developing a web-based system and will help us build a platform that is easy to use and manage.

HTML: We chose HTML because it will help us structure the different pages of the website, including the registration page, login page and item reporting forms.

CSS: We will use CSS to organise the appearance of the website, making the pages presentable and easy for students to navigate.

JavaScript: JavaScript is our main programming language. We chose it because it can be used for both frontend interactions and backend development. This will make communication between the different parts of our system easier.

Node.js: We chose Node.js because it allows us to run JavaScript on the server side. It will help the system receive and process requests from students and administrators.

Express.js: We chose Express.js because it makes backend development easier. It will help us create routes and handle requests such as student registration, reporting items, searching for belongings and managing claims.

MongoDB: We chose MongoDB as our database because it can store different types of information in a flexible and organised format. It also works well with JavaScript and Node.js, making it suitable for our project.

Conclusion

We chose a three-tier architecture because it gives our Lost and Found System a clear structure and allows each part of the application to perform its own function. The frontend will handle what users see and interact with, the backend will process requests and manage the system's operations, while MongoDB will store the information.

With these technologies and architectural layers, we believe we can develop a useful platform that will make it easier for Babcock University students to report lost belongings, search for missing items and recover their property.