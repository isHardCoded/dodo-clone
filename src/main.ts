import { NAMES } from "./data"

// Promise - объект, представляющий результат асинхронной операции

// status - pending, fulfilled, rejected
// fuctions - resolve, reject 


// https://jsonplaceholder.typicode.com/users

async function fetchPosts() {
  const response = await fetch("https://jsonplaceholder.typicode.com/posts")
  const data = await response.json()
  return data
}

document.addEventListener('DOMContentLoaded', async () => {
  const posts = await fetchPosts()

  const list = document.querySelector(".list")

  posts.forEach((post: any) => {
    const li = document.createElement('li')
    li.textContent = `${post.id} - ${post.title}`

    list?.appendChild(li)
  })
})

document.querySelector("#app")!.innerHTML = `
  <h1>Hello!</h1>
  <ul class="list">
   
  </ul>
`