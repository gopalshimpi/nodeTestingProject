import request from "supertest";
import { describe, expect, it } from 'vitest';
import app from "../src/app";
import { not } from "supertest/lib/cookies";

describe('API  GET /find_even', () => {
	it('api should return number Even', async () => {
		const res = await request(app).get('/find_even?num=2');
		expect(res.status).toBe(200);
		expect(res.body.result).toBe("Even")
	})

	it('api should return number Odd', async () => {
		const res = await request(app).get('/find_even?num=3');
		expect(res.status).toBe(200);
		expect(res.body.result).toBe("Odd")
	})

	it('api should return number invalid', async () => {
		const res = await request(app).get('/find_even?nm=abc');
		expect(res.status).toBe(400);
	})
})

describe('API POST /find_prime', ()=> {
	it('api should return prime number', async () =>{
		const res = await request(app)
      .post("/find_prime")
      .send({ num: 7 });

			expect(res.status).toBe(200);
			expect(res.body.result).toBe('Prime');
	})

	it('api should return Not prime number', async () =>{
		const res = await request(app)
      .post("/find_prime")
      .send({ num: 8 });

			expect(res.status).toBe(200);
			expect(res.body.result).not.toBe('Prime');
	})

	it('api should return number invalid', async () => {
		const res = await request(app).post('/find_prime').send({num: '9'});
		expect(res.status).toBe(400);
	})
})
