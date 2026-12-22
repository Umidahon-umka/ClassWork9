API = `https://6b2ac22c087af5a3abc9bd32.mockapi.io/ToDo`;

async function GetUsers() {
  try {
    let res = await fetch(API);
    let data = await res.json();
    console.log(data);
  } catch (error) {
    console.log(error);
  }
}

async function postTodo() {
  let res = await fetch(API, {
    method: "POST",
    headers: {"Content-type": 'aplication/json'},
    body:  JSON.stringify({title: "Yangi TODO", comleated: false})
  });
  let newTodo = await res.json();
  console.log(newTodo);

  GetUsers()
}
postTodo()