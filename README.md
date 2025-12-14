🏥 Online Appointment Management Portal (MERN Stack)

A simple and clean Appointment Booking System built using the MERN stack:
React + ShadCN UI (Frontend), Node.js + Express (Backend), and MongoDB (Database).

- This project allows users to:
- View available doctors
- Book appointments
- Store data in MongoDB
- Navigate easily between pages

🚀 Features
✔ Doctor Management

Displays list of doctors (Name, Specialization, Consultation Fee)

Doctors seeded with dummy data

✔ Appointment Booking

Book an appointment with:

- Patient Name
- Selected Doctor
- Date
- Time

✔ ShadCN UI Components

Modern and clean UI
Reusable components (Button, Input, Card, Select)

✔ Fully Functional MERN Backend

- Express REST APIs
- MongoDB data storage
- Mongoose models for Doctors & Appointments

HOSPITAL DASHBOARD/
│── backend/
│     ├── models/
│     │     ├── Doctor.js
│     │     ├── Appointment.js
│     ├── routes/
│     │     ├── doctorRoutes.js
│     │     ├── appointmentRoutes.js
│     ├── index.js
│     ├── package.json
│
└── frontend/
      ├── src/
      │     ├── components/
      │     │     ├── DoctorCard.jsx
      │     │     ├── AppointmentCard.jsx
      │     │     ├── InputField.jsx
      │     │     ├── Header.jsx
      │     ├── pages/
      │     │     ├── DoctorList.jsx
      │     │     ├── BookAppointment.jsx
      │     │     ├── Appointments.jsx
      │     ├── App.jsx
      │     ├── main.jsx
      ├── package.json

⚙️ Backend Setup (Node + Express + MongoDB)
cd backend
npm install
npm start
http://localhost:5000

🎨 Frontend Setup (React + Vite + ShadCN UI)
cd frontend
npm install
npx shadcn-ui init
npx shadcn-ui add button
npx shadcn-ui add input
npx shadcn-ui add select
npx shadcn-ui add card
npm run dev
http://localhost:5173


🔗 API Endpoints

Doctors
Method	Endpoint	Description
GET	/api/doctors	Get all doctors
GET	/api/doctors/seed	Insert dummy doctors
POST	/api/doctors	Add new doctor

Appointments
Method	Endpoint	Description
POST	/api/appointments	Book appointment
GET	/api/appointments	View all appointments

🖥 Frontend Pages

1. Doctor List Page

Displays doctors in card format.

2. Book Appointment Page

Allows booking an appointment using:
Patient Name input
ShadCN Select (Doctor dropdown)
Date & Time pickers

3. Appointments Page

Shows booked appointments with doctor details.

🛠 Technologies Used
Frontend

React
Vite
ShadCN UI
Axios

Tailwind CSS

Backend
Node.js
Express
Mongoose
CORS
Database
MongoDB (Local or Atlas)

🎯 Future Enhancements (Optional)

Admin panel (add/update/delete doctors)
Authentication (JWT)
Appointment filtering & sorting
Doctor images & profile pages
Deploy backend (Render) + frontend (Vercel)

✅ Conclusion

This mini appointment system demonstrates:
Clean MERN architecture
UI built with ShadCN components
API integration
Real data storage in MongoDB
Smooth appointment booking workflow