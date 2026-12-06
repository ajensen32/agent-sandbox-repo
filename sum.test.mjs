import { test } from 'node:test';
import assert from 'node:assert';

// Pure sum function
function sum(numbers) {
  return numbers.reduce((acc, num) => acc + num, 0);
}

// Test 1: Positive integers
test('sum of positive integers', () => {
  const result = sum([1, 2, 3, 4, 5]);
  assert.strictEqual(result, 15);
});

// Test 2: Negative inputs
test('sum with negative inputs', () => {
  const result = sum([10, -5, 3, -2]);
  assert.strictEqual(result, 6);
});
