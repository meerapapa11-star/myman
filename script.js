
function checkPassword() {
    const password = document.getElementById("password").value;
    const message = document.getElementById("message");

    if (password === "meow1701") {
        message.innerHTML = "Surprise coming soon my man..💋🫀😺💎!!";

        // Hide password page
        document.getElementById("passwordPage").style.display = "none";

        // Show cake page
        document.getElementById("cakePage").style.display = "block";

    } else {
        message.innerHTML = "Oops! Try again, Thangow 💋";
    }
}
// BLOW THE CANDLE
function blowCandle() {

    document.getElementById("flame").style.display = "none";

    document.getElementById("blowButton").style.display = "none";

    document.getElementById("birthdayWish").style.display = "block";

    document.getElementById("wishMessage").style.display = "block";

    document.getElementById("balloonSection").style.display = "block";

}


// BALLOON PHOTO REVEAL
function revealPhoto(index) {

    const balloon = document.querySelectorAll(".balloon")[index];

    const photoCard = document.getElementById("photoCard" + index);

    balloon.style.display = "none";

    photoCard.style.display = "block";

    document.getElementById("photoSection").style.display = "block";

}