// Two Sum Solution
const twoSum = (nums, target) => {
  const map = new Map(); // Stores: Number -> Index

  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];

    // If complement exists in map, we found the pair
    if (map.has(complement)) {
      return [map.get(complement), i];
    }

    // Otherwise, store current number and index
    map.set(nums[i], i);
  }
};

// Test Case
const nums = [2, 7, 11, 15];
const target = 9;
const result = twoSum(nums, target);

// Print the output as requested
console.log(JSON.stringify(result)); // Outputs: [0,1]
