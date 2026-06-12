fetch("https://jsonplaceholder.typicode.com/posts")
    .then(function (response) {
        return response.json();
    })
    .then(function (users) {
        users.forEach(function (user) {
            console.log(user.id);
        });
    });