import { describe, it, expect } from 'vitest';
import supertest from 'supertest';
import { app } from '../src/app.js';
import { reset } from 'supertest/lib/cookies.js';
import { error } from 'node:console';

const request = supertest(app);

// ============================================================
// Health endpoint — example provided, do not modify
// ============================================================
describe('GET /health', () => {
  it('should return 200 OK', async () => {
    const res = await request.get('/health');
    expect(res.statusCode).toEqual(200);
  });
});

// ============================================================
// TODO: Write tests for the add endpoint
// ============================================================
describe('GET /api/v1/add', () => {
  it('should return the sum of two numbers', async () => {
    const res = await request.get('/api/v1/add').query({ a: '37', b: "30"});
  

  expect(res.statusCode).toEqual(200);
  expect(res.body).toEqual({ result: 67})
  });


  it('should handle negative numbers', async () => {
   const res = await request.get('/api/v1/add').query({ a: '-1', b: "-1"});
  

  expect(res.statusCode).toEqual(200);
  expect(res.body).toEqual({ result: -2})
  });
  

  it('should return 400 if operands are missing', async () => {
    const res = await request.get('/api/v1/add').query({ a: '37'});
  

  expect(res.statusCode).toEqual(400);
  expect(res.body).toEqual({ error: "Invalid Operands"})
  });
  

  it('should return 400 if operands are not numbers', async () => {
    const res = await request.get('/api/v1/add').query({ a: 'foo', b: "30"});
  

  expect(res.statusCode).toEqual(400);
  expect(res.body).toEqual({ error: "Invalid Operands"})
  });
 
});

// ============================================================
// TODO: Write tests for the subtract endpoint
// ============================================================
describe('GET /api/v1/subtract', () => {
  it('should return the difference of two numbers', async () => {
    const res = await request.get('/api/v1/subtract').query({ a: '37', b: "30"});
  

  expect(res.statusCode).toEqual(200);
  expect(res.body).toEqual({ result: 7})
  });

  it('should handle negative numbers', async () => {
   const res = await request.get('/api/v1/subtract').query({ a: '-1', b: "-1"});
  

  expect(res.statusCode).toEqual(200);
  expect(res.body).toEqual({ result: 0})
  });
  

  it('should return 400 if operands are missing', async () => {
    const res = await request.get('/api/v1/subtract').query({ a: '37'});
  

  expect(res.statusCode).toEqual(400);
  expect(res.body).toEqual({ error: "Invalid Operands"})
  });
  

  it('should return 400 if operands are not numbers', async () => {
    const res = await request.get('/api/v1/subtract').query({ a: 'foo', b: "30"});
  

  expect(res.statusCode).toEqual(400);
  expect(res.body).toEqual({ error: "Invalid Operands"})
  });
 
});

// ============================================================
// TODO: Write tests for the multiply endpoint
// ============================================================
describe('GET /api/v1/multiply', () => {
  it('should return the product of two numbers', async () => {
    const res = await request.get('/api/v1/multiply').query({ a: '6', b: "7"});
  

  expect(res.statusCode).toEqual(200);
  expect(res.body).toEqual({ result: 42})
  });

  it('should handle negative numbers', async () => {
   const res = await request.get('/api/v1/multiply').query({ a: '-1', b: "-1"});
  

  expect(res.statusCode).toEqual(200);
  expect(res.body).toEqual({ result: 1})
  });
  

  it('should return 400 if operands are missing', async () => {
    const res = await request.get('/api/v1/multiply').query({ a: '37'});
  

  expect(res.statusCode).toEqual(400);
  expect(res.body).toEqual({ error: "Invalid Operands"})
  });
  

  it('should return 400 if operands are not numbers', async () => {
    const res = await request.get('/api/v1/multiply').query({ a: 'foo', b: "30"});
  

  expect(res.statusCode).toEqual(400);
  expect(res.body).toEqual({ error: "Invalid Operands"})
  });
 
});

// ============================================================
// TODO: Write tests for the divide endpoint
// ============================================================
describe('GET /api/v1/divide', () => {
  it('should return the quotient of two numbers', async () => {
    const res = await request.get('/api/v1/divide').query({ a: '42', b: "7"});
  

  expect(res.statusCode).toEqual(200);
  expect(res.body).toEqual({ result: 6})
  });

 it('should handle negative numbers', async () => {
   const res = await request.get('/api/v1/divide').query({ a: '-1', b: "-1"});
  

  expect(res.statusCode).toEqual(200);
  expect(res.body).toEqual({ result: 1})
  });
  

  it('should return 400 if operands are missing', async () => {
    const res = await request.get('/api/v1/divide').query({ a: '37'});
  

  expect(res.statusCode).toEqual(400);
  expect(res.body).toEqual({ error: "Invalid Operands"})
  });
  

  it('should return 400 if operands are not numbers', async () => {
    const res = await request.get('/api/v1/divide').query({ a: 'foo', b: "30"});
  

  expect(res.statusCode).toEqual(400);
  expect(res.body).toEqual({ error: "Invalid Operands"})
  });

  it('should return 400 when b is 0 (division by zero)', async () => {
    const res = await request.get('/api/v1/divide').query({ a: "67", b: "0"});

  expect(res.statusCode).toEqual(400);
  expect(res.body).toEqual({ error: "Division by zero"})
  });
});
