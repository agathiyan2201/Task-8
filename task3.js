// Multi-Country Meeting Time

let now = new Date();

console.log(
  "India:",
  now.toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
  })
);

console.log(
  "New York:",
  now.toLocaleString("en-US", {
    timeZone: "America/New_York",
  })
);

console.log(
  "Tokyo:",
  now.toLocaleString("en-JP", {
    timeZone: "Asia/Tokyo",
  })
);