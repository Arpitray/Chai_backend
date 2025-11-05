
require('dotenv').config()
const express = require('express')
const app = express()
const port = process.env.PORT || 3000

const githubData = {
    
  "login": "Arpitray",
  "id": 208373895,
  "node_id": "U_kgDODGuIhw",
  "avatar_url": "https://avatars.githubusercontent.com/u/208373895?v=4",
  "gravatar_id": "",
  "url": "https://api.github.com/users/Arpitray",
  "html_url": "https://github.com/Arpitray",
  "followers_url": "https://api.github.com/users/Arpitray/followers",
  "following_url": "https://api.github.com/users/Arpitray/following{/other_user}",
  "gists_url": "https://api.github.com/users/Arpitray/gists{/gist_id}",
  "starred_url": "https://api.github.com/users/Arpitray/starred{/owner}{/repo}",
  "subscriptions_url": "https://api.github.com/users/Arpitray/subscriptions",
  "organizations_url": "https://api.github.com/users/Arpitray/orgs",
  "repos_url": "https://api.github.com/users/Arpitray/repos",
  "events_url": "https://api.github.com/users/Arpitray/events{/privacy}",
  "received_events_url": "https://api.github.com/users/Arpitray/received_events",
  "type": "User",
  "user_view_type": "public",
  "site_admin": false,
  "name": null,
  "company": null,
  "blog": "",
  "location": null,
  "email": null,
  "hireable": null,
  "bio": null,
  "twitter_username": null,
  "public_repos": 20,
  "public_gists": 0,
  "followers": 1,
  "following": 5,
  "created_at": "2025-04-20T15:00:28Z",
  "updated_at": "2025-10-29T20:08:19Z"
}

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/github',(req,res) => 
{
    res.json(githubData);
})
app.get('/about', (req,res) => 
{
    res.send('About Page')
})

app.get('/contact', (req,res) =>
{
    res.send('Contact Page')
})
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
