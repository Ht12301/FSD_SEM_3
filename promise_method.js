const promise1 = new Promise((resolve, reject) => {
    let user = true
    if (!user) {
        reject({
            status: "fail",
            message: new Error("User not fetched")
        })
    } else {
        resolve({
            username: "harendra",
            location: "Noida"
        })
    }
})
const promise2 = new Promise((resolve, reject) => {
    let orders = true
    if (orders) {
        resolve({
            orderId: 101,
            ordername: "smartphone"
        })
    } else {
        reject({
            status: "fail",
            message: new Error("Orders not fetched")
        })
    }
})
//Promise.all([promise1, promise2])
//.then((response) => {
   //     console.log(response);
  //  })
   // .catch((error) => {
  //      console.error(error.message);
   // })

  // Promise.race([promise1, promise2])
    //.then((response) => {
      //  console.log(response);
    //})
    //.catch((error) => {
      //  console.error(error.message);
    //})
   //Promise.allSettled([promise1, promise2])
    //.then((response) => {
     //   console.log(response);
    //})
    //.catch((error) => {
      //  console.error(error.message);
    //})

    function anyMethodOutput(promise1, promise2) {
     return Promise.any([promise1, promise2])
    .then((response) => {
        console.log(response);
    })
        .catch((error) => {
        console.error(error.message);
    });
    }


  async  function getData() {
        let data = await anyMethodOutput(promise1, promise2)
        console.log(data);
  } catch (error) {
        console.error(error);
  }

  getData()