import { strict as assert } from "node:assert";
import { describe, it } from "node:test";
import { hello } from "./hello";

describe("hello", () => {
	it('should return "Hello!" when no name is provided', () => {
		assert.equal(hello(), "Hello!");
	});

	it('should return "Hello {name}!" when a name is provided', () => {
		assert.equal(hello("John"), "Hello John!");
		assert.equal(hello("Alice"), "Hello Alice!");
	});
});
