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