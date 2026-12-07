const users = [
  { name: "Aisha", address: { city: "Lahore" } },
  { name: "Bilal" },
  { name: "Sara", address: { city: "Karachi" } },
];
for (const u of users) {
  console.log(u.name + " lives in " + u.address.city);
}
// expected: all three names are printed