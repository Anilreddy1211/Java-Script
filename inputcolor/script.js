let inputcolor = prompt("Enter color name");

let user = document.getElementById("user");

let card = document.createElement("div");

card.setAttribute("style", `background-color:${inputcolor}; width:50% ;height:50vh;`);

user.append(card);
