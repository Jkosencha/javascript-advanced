function add(a, b) {
  return a + b;
}

// Simple test function (no framework)
function testAdd() {
  const result = add(2, 3);

  if (result === 5) {
    console.log("✅ Test passed");
  } else {
    console.log("❌ Test failed");
  }
}

testAdd();


// 2 Unit Test
describe("currentAgeForBirthYear", () => {
  it("returns the age of a person based on the year of birth", () => {
    const birthYear = 1984;
    const ageOfPerson = currentAgeForBirthYear(birthYear);
    expect(ageOfPerson).toBe(40);
  });
});