# PRODUCT REQUIREMENTS DOCUMENT

## Campus Lost-and-Found Management System

| Document detail | Information |
|---|---|
| Course | BU-209 Backend Engineering |
| Assignment | Week 4 – Product Requirements Document |
| Team name | **CodeX** |
| Project | Campus Lost-and-Found Management System |
| Version | 1.0 |
| Date | 24 November 2026 |
| Document status | Team project draft |

---

## 1. Introduction

Students move between lecture halls, laboratories, libraries, hostels and other campus facilities every day. During these activities, personal belongings such as books, phones, keys, identity cards, wallets and water bottles can be misplaced. When an item is found, the person who finds it may not know how to reach its owner. In the same way, a student who has lost something may not know where to ask or whether the item has already been found.

The Campus Lost-and-Found Management System is a proposed web application that provides a central place for reporting and searching for found belongings. The first version will focus on a simple process: report an item, browse available reports, search for a matching item and update its status after it has been returned.

## 2. Problem statement

The problem addressed by this project is the difficulty students may experience when trying to recover belongings misplaced within the campus environment. Information about found property can be shared through informal channels such as class group chats, course representatives, friends, departmental offices or security points. When information is spread across different channels, a student may not know which source to check. Messages can also become difficult to find in busy group conversations.

The proposed system will bring found-item reports together in one searchable location. It is intended to support the existing campus process rather than replace the staff or security personnel responsible for keeping valuable items safe.

## 3. Problem context and initial analysis

The project focuses on three common situations that the system is designed to address:

1. A student misplaces an item and needs a convenient way to check whether it has been found.
2. A student or staff member finds an item and needs a consistent way to share information about it.
3. A person responsible for keeping a found item needs a way to communicate its collection location and update its status when it is returned.

### 3.1 People affected

- **Students who lose items:** need to search for reports and identify the correct collection point.
- **Students or staff who find items:** need to report what they found without exposing sensitive information.
- **Campus office or security personnel:** may receive found property and help verify ownership and arrange collection.

### 3.2 Existing ways of handling lost property

Possible methods include asking friends or classmates, posting in class or departmental messaging groups, contacting a course representative, revisiting the location where the item was last seen, or asking at a departmental office or security point. These methods are familiar and easy to use, but information may be distributed across several places.

### 3.3 Gaps the proposed system addresses

- There may be no single searchable list of reported found items.
- A message about a found item may be overlooked in a busy group chat.
- Students may not know which office or person to contact.
- It may be difficult to know whether an item is still available or has already been collected.

These points form the project's initial problem analysis. The team should compare them with feedback from students and the relevant campus office during its project discovery and pilot activities.

## 4. Project aim and objectives

### 4.1 Aim

To develop a simple web-based platform that helps members of the campus community report, search for and track found belongings.

### 4.2 Objectives

- Provide a central list of found-item reports.
- Allow a finder to submit the details of an item.
- Allow students to search by item name, location or description.
- Allow users to filter reports by category and status.
- Display the location where an item was found and its collection point.
- Make it possible to update an item's status after it has been returned.
- Keep the first version small enough to test with one department or campus group.

## 5. Proposed solution

The proposed solution is a browser-based Lost-and-Found Board. A person who finds an item opens the application and submits a report containing a general item name, category, location, date found, short description and collection point. The report is saved and displayed on the board.

A student who has lost an item can open the board, search using a keyword and filter the reports by category. If a likely match is found, the student can visit the stated collection point. The person holding the item should verify ownership in person before handing it over. Once the item has been collected, its report can be marked as returned.

## 6. Target users and user stories

### 6.1 Target users

| User | Need |
|---|---|
| Student who lost an item | Find out whether the item has been reported and where to ask for it. |
| Person who found an item | Record the item and provide useful collection information. |
| Campus staff or security contact | Help manage collection and confirm when an item has been returned. |

### 6.2 User stories

- As a student who has lost an item, I want to search found-item reports so that I can check whether someone has found it.
- As a person who finds an item, I want to submit a report so that its owner can locate it.
- As a user, I want to filter reports by category so that I can find relevant items more quickly.
- As the person managing a found item, I want to mark it as returned so that users can see its current status.

## 7. Minimum viable product (MVP)

The MVP will contain only the functions required to demonstrate the main lost-and-found process.

| ID | Feature | Priority | Acceptance criteria |
|---|---|---|---|
| FR-01 | Add found item | Must have | A valid form creates a new item report. |
| FR-02 | View reports | Must have | Users can view saved found-item reports. |
| FR-03 | Search | Must have | A keyword can match the item name, location, description or collection point. |
| FR-04 | Category filter | Should have | Selecting a category limits the displayed reports. |
| FR-05 | Status filter | Should have | Users can view available reports or all reports. |
| FR-06 | Collection details | Must have | Each report displays where the item was found and where to ask for collection. |
| FR-07 | Mark as returned | Should have | A report's status can be changed from Available to Returned. |
| FR-08 | Input validation | Must have | Required fields and allowed categories are checked before saving. |

### 7.1 Features outside the MVP

The first version will not include a mobile application, online payments, delivery services, facial recognition, automatic owner identification, live chat, push notifications or campus-wide single sign-on. These features can be considered only if the pilot demonstrates a need for them.

## 8. Functional requirements

1. The system shall allow a user to submit a found-item report.
2. The system shall require an item name, category, found location, date found, description and collection point.
3. The system shall assign a unique identifier to each report.
4. The system shall save reports so they remain available after the page is refreshed.
5. The system shall display saved reports in a list or card layout.
6. The system shall support keyword search across the item's name, location, description and collection point.
7. The system shall allow filtering by category and status.
8. The system shall display a clear message when no report matches a search.
9. The system shall allow a report to be marked as returned.
10. The system shall reject invalid or incomplete submissions and display an understandable error message.

## 9. Non-functional requirements

- **Usability:** The forms and search controls should be simple enough for a first-time user to understand.
- **Responsiveness:** The interface should work on common mobile and desktop screen sizes.
- **Performance:** The small pilot list should load without unnecessary delay on a normal internet connection.
- **Reliability:** Reports should remain saved when the page is refreshed or the server is restarted normally.
- **Privacy:** Public reports must not contain phone numbers, student identification numbers, home addresses or other private details.
- **Security:** A deployed version should require authorised access for actions such as moderating reports and marking items as returned.
- **Maintainability:** The code should be separated into clear frontend, backend and data-storage responsibilities.

## 10. System workflow

### 10.1 Finder workflow

1. The finder opens the Lost-and-Found Board.
2. The finder selects the report-item form.
3. The finder enters the item's general details and collection point.
4. The system validates the submitted information.
5. The system saves the report and displays it on the board.

### 10.2 Owner workflow

1. The student opens the board.
2. The student enters a keyword or selects a category.
3. The system displays matching reports.
4. The student checks the general description and collection point.
5. The student visits the stated collection point.
6. The person holding the item verifies ownership before handover.
7. The report is marked as returned after collection is confirmed.

## 11. Data requirements

Each found-item record will contain the following fields:

| Field | Data type | Description |
|---|---|---|
| id | String | Unique identifier generated by the system. |
| name | String | General name of the item. |
| category | String | Item category selected from the available options. |
| location | String | General campus location where the item was found. |
| foundDate | Date | Date the item was found. |
| description | String | Short public description that does not reveal every identifying detail. |
| collectionPoint | String | Office or approved location where the owner can ask about collection. |
| status | String | Available or Returned. |
| createdAt | Date/time | Date and time the report was created. |
| returnedAt | Date/time | Date and time the item was marked as returned, where applicable. |

## 12. Backend/API requirements

The prototype will expose the following HTTP endpoints:

| HTTP method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/items` | Retrieve found-item reports. |
| POST | `/api/items` | Create a found-item report. |
| PATCH | `/api/items/:id/returned` | Mark a report as returned. |

The backend will validate incoming data, generate record identifiers, read and write the records, and return JSON responses to the frontend.

## 13. Proposed technology and implementation approach

The requirements and workflow are defined before selecting the implementation tools. For the prototype, the team will use:

| Technology | Role |
|---|---|
| HTML | Structure of the web pages and forms. |
| CSS | Layout, colours and responsive styling. |
| JavaScript | Browser interactions, search and filtering. |
| Node.js | Backend server and API endpoints. |
| JSON file | Simple local storage for prototype records. |

The prototype uses Node.js built-in modules, so no third-party package installation is required. A JSON file is appropriate for demonstrating the basic workflow with a small amount of sample data. A real multi-user deployment should use a proper database such as SQLite or PostgreSQL.

## 14. Validation and testing plan

The following tests will be used to check the MVP:

| Test | Action | Expected result |
|---|---|---|
| T01 | Submit a report with all required fields | The report is saved and displayed. |
| T02 | Submit a report with a required field missing | The system rejects it and shows an error. |
| T03 | Search using part of an item name | Matching reports are displayed. |
| T04 | Search using a campus location | Reports matching the location are displayed. |
| T05 | Select a category filter | Only reports in that category are displayed. |
| T06 | Refresh the browser | Previously saved reports remain visible. |
| T07 | Mark an available report as returned | Its status changes to Returned. |
| T08 | Search for a word with no match | A no-results message is displayed. |
| T09 | Open the page on a mobile-sized screen | The layout remains readable and usable. |

## 15. Risks and mitigation

| Risk | Effect | Mitigation |
|---|---|---|
| False reports | Users may be misdirected. | Introduce report review or moderation for a real deployment. |
| False ownership claims | An item could be handed to the wrong person. | Keep one identifying detail private and verify ownership at collection. |
| Personal information exposed | A student's privacy may be affected. | Do not request or publish sensitive personal details. |
| Old reports remain visible | Users may search for items already collected. | Update the status promptly after handover. |
| Low adoption | Few students may use the platform. | Pilot with a defined student group and gather feedback. |
| Loss of local data | Reports could be lost if the prototype files are deleted. | Back up prototype data; use managed storage and backups for a real service. |

## 16. Success measures

The pilot can be evaluated using the following measures:

- Number of found-item reports submitted.
- Number and proportion of reports marked as returned.
- Time taken by a test user to locate a matching report.
- Whether users can complete the reporting form without assistance.
- Feedback from students and the campus contact responsible for found property.
- Common problems or suggestions reported during the pilot.

The team should record actual results during testing rather than assume that the system has achieved these outcomes.

## 17. Limitations and future improvements

The initial prototype is intended to demonstrate the main workflow. It does not yet provide user accounts, staff roles, report approval, image uploads, notifications, audit logs, database backups or production-level access control. The current local JSON storage is not designed for concurrent use by a large campus community.

Possible future improvements include user authentication, staff moderation, image attachments, email notifications, automatic expiry of old reports, a database, usage analytics and deployment on an approved campus server. These improvements should be prioritised based on feedback from the pilot.

## 18. Conclusion

The Campus Lost-and-Found Management System aims to make it easier for students to report and search for belongings found around campus. By bringing reports into one searchable board and displaying a collection point and status for each item, the proposed MVP addresses the communication and tracking steps involved in returning found property.

The first version will remain focused on reporting, viewing, searching, filtering and updating item status. A small pilot and feedback from students and the relevant campus office will help the team decide what should be improved before the system is expanded.

---

**Prepared by:** Team CodeX  
**Course:** BU-209 Backend Engineering  
**Deliverable:** Week 4 – PRD.md
