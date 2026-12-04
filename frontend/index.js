var users = [
    {
        name: "John Doe",
        image: "john.png",
        gender: "Male"
    },
    {
        name: "Jane Doe",
        image: "jane.png",
        gender: "Female"
    }
]

var currId = 0

function toggleUser(){
    currId = (currId + 1) % users.length;
    var userImage = document.getElementById("userImage");
    var userName = document.getElementById("userName");
    var userGender = document.getElementById("userGender");
    userImage.src = users[currId].image;
    userName.innerHTML = users[currId].name;
    userGender.innerHTML = users[currId].gender;
}

function randomUser(){
    fetch("https://randomuser.me/api")
    .then(function(res){
        return res.json();
    })
    .then(function(data){
        var user = data.results[0];
        var userImage = document.getElementById("userImage");
        var userName = document.getElementById("userName");
        var userGender = document.getElementById("userGender");
        userImage.src = user.picture.large;
        userName.innerHTML = user.name.first + " " + user.name.last;
        userGender.innerHTML = user.gender;
    })
    .catch(function (err) {
        console.log("Error fetching random user:", err);
    });
}

function myrandomUser(){
    fetch("/api/users/randomuser")
    .then(function(res){
        return res.json();
    })
    .then(function(data){
        var userImage = document.getElementById("userImage");
        var userName = document.getElementById("userName");
        var userGender = document.getElementById("userGender");
        userImage.src = data.image;
        userName.innerHTML = data.name;
        userGender.innerHTML = data.gender;
    })
    .catch(function (err) {
        console.log("Error fetching random user:", err);
    });
}