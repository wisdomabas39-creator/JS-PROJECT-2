const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

let curentInput = "";

buttons.forEach((button) => {
    button.addEventListener("click", clickDisplay(button))
})

function clickDisplay(value){
    console.log(value.textContent);
}


// buttons.forEach((button) =>{
//     button.addEventListener("click", () =>{
//         const value = button.textContent;
//         console.log(value);

//         if (value === "CE") {
//             display.textContent = "0";
//             curentInput = "";
//         } else if (value === "=") {
//             try {
//                 let result = eval(curentInput);
//                 display.textContent = result;
//                 // curentInput = "";
//             } catch {
//                 display.textContent = "Error";
//                 curentInput = "";
//             }
//         } else { 
//             if (display.textContent === "0") {
//                 curentInput = value;
//         }else{
//             curentInput += value;
//         }
//         console.log(curentInput);
//         display.textContent = curentInput;
//   }
// }
//     )

// }
// )


