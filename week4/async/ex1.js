function delay(ms, value) {

    return new Promise((resolve) => {

        setTimeout(() => {

            resolve(value);

        }, ms);

    });

}


//usage

async function main() {

    console.log("start");

    const start = performance.now();

    const result = await delay(500, "Hello");

    const end = performance.now();

    console.log("end");
    console.log(result);
    console.log("Elapsed:", end - start, "ms");

}

main();