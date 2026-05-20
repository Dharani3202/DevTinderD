-Auth router
POST /signup
POST /login
POST /logout

-Profile Router 
GET /profile/view
PATCH /profile/edit
PATCH profile/password

-Connection Request Router
POST request/send/intrested/:userId
POST request/send/ignored/:userId
POST request/review/accepted/:userId
POST request/review/rejected/:userId

-User ROuter
GET user/connections
GET user/requests/recieved
GET user/feed           gets you the profile of other users when tinder is loaded(this do not make an api call for one user at a time, one api call will give 30 profiles at  a time )


{
"emailId":"akula@gmail.com",
"password":"Ammu$123"
}
