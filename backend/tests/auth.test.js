require('dotenv').config();
const request = require('supertest');
const mongoose = require('mongoose');
const app = require('../app'); 
const User = require('../models/User'); 

beforeAll(async () => {
    await mongoose.connect(process.env.MONGO_URI);
});

afterAll(async () => {
    await User.deleteMany({ email: 'test@example.com' });
    await User.deleteMany({ email: 'login@example.com' });
    await mongoose.connection.close();
});

describe('Auth API', () => {
    it('should register a new user', async () => {
        const res = await request(app)
            .post('/api/auth/register')
            .send({
                username: 'testuser',
                email: 'test@example.com',
                password: 'password123'
            });
        
        expect(res.statusCode).toEqual(201);
        expect(res.body).toHaveProperty('token');
    });
    it('should login a registered user and return a token', async () => {
        // 1. Setup: Register a user first so we have someone to login
        await request(app)
            .post('/api/auth/register')
            .send({
                username: 'loginuser',
                email: 'login@example.com',
                password: 'password123'
            });

        // 2. Action: Try to Login
        const res = await request(app)
            .post('/api/auth/login') // <--- This route doesn't exist yet!
            .send({
                email: 'login@example.com',
                password: 'password123'
            });

        // 3. Assertion: We expect success (200 OK)
        expect(res.statusCode).toEqual(200);
        expect(res.body).toHaveProperty('token');
    });

    it('should reject invalid credentials', async () => {
        // Action: Try to Login with wrong password
        const res = await request(app)
            .post('/api/auth/login')
            .send({
                email: 'login@example.com',
                password: 'wrongpassword'
            });

        // Assertion: We expect failure (400 Bad Request)
        expect(res.statusCode).toEqual(400);
    });
});