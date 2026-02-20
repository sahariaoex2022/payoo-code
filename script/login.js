document.getElementById('login-btn')
    .addEventListener('click', function () {
        const numberInput = document.getElementById('input-number')
        const contactNumber = numberInput.value
        console.log(contactNumber)
        const inputPin = document.getElementById('input-pin')
        const pin = inputPin.value
        console.log(pin)
        if (contactNumber == "01750035426" && pin == '1234') {
            alert('Login Successfully')
            window.location.assign("/home.html")
        }
        else {
            alert('Login Failed')
        }



    })