document.getElementById("cashout-btn").addEventListener("click", function () {
  //1- get the agent number & validate
  const cashoutNumber = getValueFromInput("cashout-number");
  if (cashoutNumber.length != 11) {
    alert("invalid number");
    return;
  }
  //2- get the amount
  const cashoutAmount = getValueFromInput("cashout-amount");

  const currentBalance = getBalance();
  //4 calculate Balance
  const newBalance = currentBalance - Number(cashoutAmount);
  console.log(newBalance);
  if (newBalance < 0) {
    alert("invalid Amount");
    return;
  }
  const pin = getValueFromInput("cashout-pin");
  if (pin === "1234") {
    alert("Cashout Successfull");
    setBalance(newBalance);
  } else {
    alert("invalid Pin");
    return;
  }
});

// document.getElementById('cashout-btn')
//     .addEventListener('click', function () {
//         const cashoutNumberInput = document.getElementById('cashout-number')
//         const cashoutNumber = cashoutNumberInput.value;
//         console.log(cashoutNumber)
//         if (cashoutNumber.length !== 11) {
//             alert('Invalid Agnet Number');
//             return;
//         }
//         const cashoutAmountInput = document.getElementById('cashout-amount')
//         const cashoutAmount = cashoutAmountInput.value
//         console.log(cashoutAmount)
//         const balanceElement = document.getElementById('balance')
//         const balance = balanceElement.innerText
//         console.log(balance)
//         const newBalance = Number(balance) - Number(cashoutAmount)

//         if (newBalance < 0) {
//             alert('Invalid Amonut')
//             return;
//         }
//         const cashoutPinInput = document.getElementById("cashout-pin");
//         const pin = cashoutPinInput.value;
//         if (pin === "1234") {
//             alert("cashout successfull");
//             console.log("new balance", newBalance);
//             balanceElement.innerText = newBalance;
//         } else {

//             alert("invalid pin");
//             return;
//         }
//     })