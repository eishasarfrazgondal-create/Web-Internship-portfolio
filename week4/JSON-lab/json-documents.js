//1.
const json1 = '{"name": "Ali", "age": 20}';

const result1 = JSON.parse(json1);

console.log(result1);

//2
const json2 = '["Apple", "Banana", "Mango"]';

const result2 = JSON.parse(json2);

console.log(result2);

//3
const json3 = '{"student": {"name": "Ali", "age": 20}}';

const result3 = JSON.parse(json3);

console.log(result3.student.name);

//4
const json4 = '"Hello World"';

const result4 = JSON.parse(json4);

console.log(result4);

//5
const json5 = 'null';

const result5 = JSON.parse(json5);

console.log(result5);