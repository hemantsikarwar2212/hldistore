# Database Schema

## User
- name: String
- email: String
- password: String (hashed)
- isVIP: Boolean
- createdAt: Date

## Plan
- name: String
- price: Number
- type: String

## Transaction
- user: ObjectId (User)
- plan: ObjectId (Plan)
- amount: Number
- date: Date
