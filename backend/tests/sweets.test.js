require('dotenv').config();
const request = require('supertest');
const mongoose = require('mongoose');
const app = require('../app');
const User = require('../models/User');
const Sweet = require('../models/Sweet');

let token; 

beforeAll(async () => {
    await mongoose.connect(process.env.MONGO_URI);
});

afterAll(async () => {
    await User.deleteMany({});
    await Sweet.deleteMany({});
    await mongoose.connection.close();
});

describe('Sweets API', () => {
    beforeEach(async () => {
        await User.deleteMany({});
        await Sweet.deleteMany({});

        await request(app).post('/api/auth/register').send({
            username: 'admin',
            email: 'admin@example.com',
            password: 'password123'
        });

        const res = await request(app).post('/api/auth/login').send({
            email: 'admin@example.com',
            password: 'password123'
        });

        token = res.body.token; 
    });

    it('should add a new sweet if user is authenticated', async () => {
        const res = await request(app)
            .post('/api/sweets') 
            .set('x-auth-token', token) 
            .send({
                name: 'Chocolate Lava Cake',
                category: 'Cakes',
                price: 5.99,
                quantity: 20,
                description: 'Delicious molten chocolate cake'
            });

        expect(res.statusCode).toEqual(201);
        expect(res.body).toHaveProperty('name', 'Chocolate Lava Cake');
    });
    it('should fetch all sweets', async () => {
        const sweet = new Sweet({
            name: 'Rasgulla',
            category: 'Dairy',
            price: 2.50,
            quantity: 50,
            description: 'Spongy white balls in syrup'
        });
        await sweet.save();

        const res = await request(app).get('/api/sweets'); 

        expect(res.statusCode).toEqual(200);
        expect(Array.isArray(res.body)).toBeTruthy();
        expect(res.body[0]).toHaveProperty('name', 'Rasgulla');
    });
});