Finance Backend API

Overview

	Finance Backend is a Node.js/Express-based backend API for managing users and financial records. It supports role-based access control (RBAC), JWT authentication, dashboard summaries, and CRUD operations for financial records. This backend is designed to serve as the backend for personal finance or expense tracking applications.

Features
	1. User Management
		Register and authenticate users
		Assign roles: viewer, analyst, admin
		Role-based restrictions for actions
		Admin can manage users (create, update role/status, delete)
	2. Financial Records
		Manage financial records: income & expense
		Each record includes:
		amount – numeric value of transaction
		type – "income" or "expense"
		category – e.g., Salary, Food, Bills
		date – transaction date
		notes – optional description
		CRUD operations supported
		Filtering by type, category, or date
	3. Dashboard / Summary
		Returns aggregated data for logged-in users:
		Total income
		Total expenses
		Net balance
		Category-wise totals
		Monthly trends
		Admins can view all records; other roles see only their own
	4. Role-Based Access Control
		Admin: full access to users and records
		Analyst: view records and dashboard, read-only
		Viewer: view dashboard and records, cannot modify
	5. Authentication
		JWT-based authentication
		Tokens expire in 1 hour
		Sent via Authorization: Bearer <token> header
	6. Validation & Error Handling
		Input validation on all endpoints
		HTTP status codes used appropriately (400, 401, 403, 404, 500)
		Descriptive error messages returned in JSON
	7. Database
		MongoDB used for persistence
		Two collections: users and records
		Relationships: Record references User via createdBy field
		
Setup Instructions
	1.Clone the repository:	
		git clone <repository-url>
		cd finance-backend
	2.Install dependencies:
		npm install
		MONGO_URI=mongodb://127.0.0.1:27017/financeDB
		JWT_SECRET=mysecretkey
		PORT=5000
	3.Start MongoDB server:
		mongod
	4.Run the backend:
		node src/app.js
Example Usage
	Create User
		curl -X POST http://localhost:5000/auth/register \
		-H "Content-Type: application/json" \
		-d '{"name":"Amal","email":"amal@test.com","password":"123456","role":"admin"}'

	Login
		curl -X POST http://localhost:5000/auth/login \
		-H "Content-Type: application/json" \
		-d '{"email":"amal@test.com","password":"123456"}'
	Create Record (Admin Only)
		curl -X POST http://localhost:5000/records \
		-H "Content-Type: application/json" \
		-H "Authorization: Bearer <admin-token>" \
		-d '{"amount":5000,"type":"income","category":"Salary","notes":"April salary","date":"2026-04-06"}'
	View Dashboard Summary
		curl -H "Authorization: Bearer <token>" http://localhost:5000/records/summary
