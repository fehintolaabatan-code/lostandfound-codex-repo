
Member: Member Two
File: 02-architecture.md
1. System Architecture
For our Campus Lost-and-Found Management System, we propose using a Three-Tier Architecture.

This architecture consists of three main layers:

Presentation Layer (Frontend):

This is the part users interact with. We will use HTML, CSS and JavaScript to create the pages, forms, search bar and item listings.

Application Layer (Backend):

This layer handles the main operations of the system, such as submitting found items, searching for items, validating information and updating item status. We propose using Node.js.

Data Layer (Database):

This layer stores information about found items, including item names, categories, locations, descriptions and statuses.
Why We Chose This Architecture
- It makes the application easier to maintain.
- It separates the different responsibilities.
- It makes development more organised.
- It allows us to add new features in the future.
2. Database Decision
We propose using PostgreSQL as our database management system.

The database will store information such as:
- Item ID
- Item name
- Item category
- Location found
- Date found
- Item description
- Collection point
- Item status
We chose PostgreSQL because it provides an organised way of storing information and makes it easier to search, retrieve and update records.
3. Hosting Plan
We propose using Render to host our application online.

Our planned hosting process includes:
1. Complete and test the application.
2. Upload the project to GitHub.
3. Connect the GitHub repository to Render.
4. Deploy the backend.
5. Connect the database.
6. Test the application online.
We chose cloud hosting because it will allow students to access the system through their browsers without installing additional software.
4. Buy vs Build Decision
For this project, we intend to build the main application ourselves while using existing tools for development and hosting.

What we will build:
- User interface.
- Found-item reporting form.
- Search functionality.
- Category and status filters.
- Backend API.
- Database structure.
Existing tools and services we will use:
Tool	Purpose
HTML, CSS, JavaScript	Frontend development
Node.js	Backend development
PostgreSQL	Database
GitHub	Code management
Render	Hosting

We chose this approach because it will help us gain practical experience while saving development time.
5. Security and Future Improvements
The system will validate information before saving it. It will also protect users' personal information.

Only authorised people should be allowed to update an item's status to Returned in a real deployment.

In the future, we may introduce:
- User registration and login.
- Image uploads.
- Email notifications.
- Separate lost-item reporting.
- An administrator dashboard.
6. Conclusion
In conclusion, we propose using a three-tier architecture for our Campus Lost-and-Found Management System because it makes the application organised and easier to maintain.

We also propose PostgreSQL for data storage and Render for hosting. We intend to develop the main features ourselves while using existing tools to support the development process.






