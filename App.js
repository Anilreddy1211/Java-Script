const root = document.getElementById("root");
const card = document.createElement("div");
card.setAttribute("style", "width:250px; height :250px ; background-color:red; border-radius:10px;");
// root.append(card);
const image = document.createElement("img");
image.setAttribute("src","Assests/lion.jpg");
image.setAttribute("style","width:300px; height:300px;padding :10px")
root.append(card,image)