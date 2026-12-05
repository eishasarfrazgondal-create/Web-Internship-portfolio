//1
const invalid1 = "{'name': 'Ali'}";

try {
    JSON.parse(invalid1);
} catch (error) {
    console.log("Error 1:", error.message);
}



//2
const invalid2 = '{name: "Ali"}';

try {
    JSON.parse(invalid2);
} catch (error) {
    console.log("Error 2:", error.message);
}




3//
const invalid3 = '{"name": "Ali",}';

try {
    JSON.parse(invalid3);
} catch (error) {
    console.log("Error 3:", error.message);
};