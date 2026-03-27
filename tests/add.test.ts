import { describe, expect, it, } from 'vitest';
import { add } from '../src/utils/add';


describe("add", () => {

  it("should throw error if input is invalid", () => {
    expect(() => add("a" as any, 5)).toThrow("Invalid Input");
  });

  it('should add both number', () => {
    const result = add(10, 20);
    expect(result).toBe(30)
  })

  it('should add negative number', () => {
    const result = add(-10, -20);
    expect(result).toBe(-30)
  })

  it('should add zero number', () => {
    const result = add(0, 5);
    expect(result).toBe(5)
  })
  

  it('should yield NaN if Invalid number provided', () => {
    expect(() => add(NaN, 5)).toThrow("Invalid Input");
  })

  it('should add floating number', () => {
    const result = add(0.1, 0.2);
    expect(result).toBeCloseTo(0.3);
  })


  it('should add -ve number', () => {
    const result = add(-5, -6);
    expect(result).toBe(-11);
  })

   it('should add +ve and -ve number', () => {
    const result = add(5, -6);
    expect(result).toBe(-1);
  })
})
