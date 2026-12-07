
//async
const wait = (ms, value) =>
  new Promise((resolve) => setTimeout(() => resolve(value), ms));
async function getUser() {
  return wait(200, { name: "Esha", city: "Karachi" });
}
async function main() {
  const user = getUser();
  console.log("Hello", user.name, "from", user.city);
}
main();