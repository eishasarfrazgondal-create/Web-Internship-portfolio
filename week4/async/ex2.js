function getUser(id, callback) {

    setTimeout(() => {

        const user = {
            id: id,
            name: "Ali"
        };

        callback(user);

    }, 300);

}

function getPosts(userId, callback) {

    setTimeout(() => {

        const posts = [
            "Post 1",
            "Post 2",
            "Post 3"
        ];

        callback(posts);

    }, 300);

}

//nested callbavks
getUser(1, function (user) {

    getPosts(user.id, function (posts) {

        console.log(posts.length);

    });

});
//promise chain
function getUserPromise(id) {

    return new Promise((resolve) => {

        getUser(id, (user) => {
            resolve(user);
        });

    });

}

function getPostsPromise(userId) {

    return new Promise((resolve) => {

        getPosts(userId, (posts) => {
            resolve(posts);
        });

    });

}

getUserPromise(1)
    .then((user) => {
        return getPostsPromise(user.id);
    })
    .then((posts) => {
        console.log(posts.length);
    })
    .catch((error) => {
        console.log("Error:", error);
    });


//async/await

async function main() {

    try {

        const user = await getUserPromise(1);

        const posts = await getPostsPromise(user.id);

        console.log(posts.length);

    } catch (error) {

        console.log("Error:", error);

    }

}

main();

