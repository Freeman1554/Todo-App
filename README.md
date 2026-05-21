# TODO TASK APP

Building a todo application that handles the following:
- Create Tasks – Add new tasks or reminders.
- Edit Tasks – Update task names, details, or deadlines.
- Delete Tasks – Remove completed or unwanted tasks.
- Mark Tasks as Complete – Track finished work.
- Set Due Dates & Reminders – Get notified before deadlines.
- Organize Tasks – Use categories, tags, or priority levels.
- Search & Filter Tasks – Quickly find specific items.
- Recurring Tasks – Automatically repeat daily, weekly, or monthly tasks.
- Cloud Backup – Save tasks securely online.

## Love to include

- Collaboration – Share task lists with other users.
- Sync Across Devices – Access tasks from phone, tablet, or computer.
- Offline Access – View or edit tasks without internet.
- Progress Tracking – Monitor productivity and completion rates.
- Notifications – Alerts for pending or overdue tasks.
- Dark/Light Mode – Customize appearance for comfort.

## Requirements
- Database - heap memory
- Error handling
- Middleware
- CORS
- Validator - joi
- Logs
- Backend - Express, Nodejs


## Requirements to be included

- Authentication: Bcrypt, jsonwebtoken, express-validator, Middleware
- Email service: nodemailer
- Logging: FS or Pino 
- External API: axios or fetch
- Frontend and Backend Connection: react-native
-  Caching: redis
- Websockets: socket.io node http
- Testing: jest
- Database - sequelize and mysql2


## API ENDPOINTS
- localhost:3001/todos(GET Method)
- http://localhost:3001/todo/active(GET Method)
- http://localhost:3001/todos/1(GET Method by :id)
- http://localhost:3001/todos(POST Method)
- http://localhost:3001/todo/completed(GET Method)
- http://localhost:3001/todos/1(PATCH Method by :id)
- http://localhost:3001/todos/1(DELETE Method by :id)
