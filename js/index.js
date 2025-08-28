// login button functionality

document.getElementById("loginButton")
.addEventListener('click', function(e){
    e.preventDefault()
    const mobileNumber = 12345678910;
    const pinNumber = 1234;
    const mobileNumberValue = document.getElementById("mobile-number").value
    const mobileNumberValueConvert = parseInt(mobileNumberValue)

    const pinNumberValue =document.getElementById("pin-number").value
    const pinNumberValueConvert = parseInt(pinNumberValue)

    console.log(mobileNumberValueConvert, pinNumberValueConvert)

    if(mobileNumberValueConvert === mobileNumber && pinNumberValueConvert === pinNumber){
        //console.log("Thanks for login")
        window.location.href="./home.html"
    } else{
        console.log("Invalid credentials")
    }
})