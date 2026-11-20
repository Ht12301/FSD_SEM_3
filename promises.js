const promise1 = new Promise((resolve, reject) => {
    let success = true;
    if (success) {
        resolve({
            username: "harendra",
            location: "Noida",
            role: "Student"
        });
    } else {
        reject("User data not fetched")
    }

    })
    promise1.then((response) => {
        console.log(response);
    })
    .catch((err) => {
        console.log(err);
    })