
# DibiEdu

DibiEdu is a learning management system pages built with React, Vite,
and Tailwind CSS. It integrates with API from DummyJSON.

## Features

- Register a new account through the DummyJSON users endpoint.
- Log in and remain authenticated using data stored in `localStorage`.
- Navigate between Home, Authentication, Users, User Details, and Assignments.
- Search users by name, role, or email.
- Open a protected user-detail page.
- Apply role-based access controls:
  - Admin and moderator roles can access the user list and user details.
  - Admin and moderator roles can view all assignments.
  - User role can view their own assignments.
- Filter assignments by completed and incomplete status.
- View Featured courses cards and quiz questions with pagination.

> [!NOTE]
> DummyJSON simulates registration with `POST /users/add`. It does not add newly registered accounts or allow them to log in. Use an existing DummyJSON demo account to test authentication and protected pages.

## Demo Login

Use the demo credentials shown on the login page:

```text
Admin
Username: michaelw
Password: michaelwpass

Moderator (teacher)
Username: oliviaw
Password: oliviawpass

User (student)
Username: averyp
Password: averyppass
```

## Routes

| Route            | Description                                              |
| ---------------- | -------------------------------------------------------- |
| `/`              | Home page                                                |
| `/auth`          | Login or registration                                    |
| `/users`         | Protected user list for authorized roles                 |
| `/users/:userId` | Protected user-detail page for authorized roles          |
| `/assignments`   | Assignments and quote quiz question bank                 |

## Technologies

- React 19
- React Router
- Vite
- Tailwind CSS
- DummyJSON REST API
- Oxlint

## DummyJSON API Usage

| Endpoint                | Purpose                                        |
| ----------------------- | ---------------------------------------------- |
| `POST /auth/login`      | Authenticate a user and return an access token |
| `POST /users/add`       | Simulate account registration                  |
| `GET /users`            | Fetch the user list                            |
| `GET /users/:id`        | Fetch a user's details and role                |
| `GET /posts`            | Fetch course/article content                   |
| `GET /todos`            | Fetch assignments                              |
| `GET /todos?userId=:id` | Fetch assignments for a specific user          |
| `GET /quotes`           | Fetch quiz question and answer data            |

Protected user requests include the login access token in the
`Authorization: Bearer <token>` header.

## Getting Started

### Prerequisites

- Node.js 18 or newer
- npm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

## Project Structure

```text
src/
  components/
    ui/             Reusable buttons, cards, pagination, and image magnifier
    Assignments.jsx Assignment filters and quote quiz bank
    Login.jsx       Login and registration forms
    UsersPage.jsx   Protected user search and list
    UserDetail.jsx  Protected user profile
    Navbar.jsx      Desktop and mobile navigation
  data/             Static course and platform content
  App.jsx           Application routes and authentication state
  main.jsx          React entry point
```

## GitHub Commit

- App.jsx Update and components update
  - Moving contents and courses data from app.jsx to contents.js and courses.js at data folder, move imagemagnifier function and make it as magnifier.jsx

- Add pagination and assignments components
  - Adding Assignment.jsx
  - Adding paginataion.jsx to be used in featured courses at home and quiz components at Assignment.jsx, adding image for courses, fetch post and quotes from dummy json

- Adding authentication and hamburger menu
  - Adding Login and UserDetail components
  - Adding authentication, to restrict access for user page and user detail for admin and moderator, assignments list for admin and moderator, and assignment list based on id for user-assigned assignments
  - Adding hamburger menu in navbar

- Implement react route
  - adding react routes for home, user, assignments
  - add chekbox for filter in assignments
  - add role at userspage
