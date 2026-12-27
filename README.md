
# Student Management System

A simple Student Management System developed using Angular to manage student records.

## Technologies Used

- Angular 21
- TypeScript
- HTML5
- CSS3
- RxJS
- Node.js
- npm

## Features
- Add new student records
- View student details in a structured table
- Edit existing student information
- Delete student records with confirmation
- Search students by name, email, or course
- Form validation for name, email, course, and age
- Duplicate email prevention
- Success and error notifications
- REST API integration using Angular HttpClient
- Real-time UI updates using Angular Signals
- Backend data synchronization with PostgreSQL

## Project Structure


```text
src/
└── app/
    ├── components/
    │   ├── student-form/
    │   │   ├── student-form.ts
    │   │   ├── student-form.html
    │   │   └── student-form.css
    │   └── student-list/
    │       ├── student-list.ts
    │       ├── student-list.html
    │       └── student-list.css
    ├── models/
    │   └── student.ts
    ├── services/
    │   └── student.ts
    ├── app.config.ts
    ├── app.routes.ts
    ├── app.ts
    ├── app.html
    ├── app.css
    └── app.spec.ts
```


## Installation and Setup

1. Clone the repository:
   ```bash
   git clone https://github.com/TEJA-1PER/student-management-system-angular.git
   ```

2. Navigate to the project folder:
   ```bash
   cd student-management-ui
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Run the application:
   ```bash
   ng serve
   ```

5. Open `http://localhost:4200/` in your browser.




## Author
Teja Chinthakindi
