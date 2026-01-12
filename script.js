const grid = document.getElementById("grid");
const preview = document.getElementById("preview");
const popup = document.getElementById("popup");
const popupText = document.getElementById("popupText");

let selected = [];

// Create 3x3 grid
for(let i=0;i<9;i++){
  const cell = document.createElement("div");
  cell.className = "cell";
  cell.onclick = () => toggleCell(i, cell);
  grid.appendChild(cell);
}

function toggleCell(i, cell){
  if(selected.includes(i)){
    selected = selected.filter(x => x !== i);
    cell.classList.remove("active");
  }else{
    selected.push(i);
    cell.classList.add("active");
  }
}

function showPopup(msg){
  popupText.innerText = msg;
  popup.style.display = "flex";
  setTimeout(() => popup.style.display = "none", 2000);
}

function setPassword(){
  if(selected.length < 3){
    showPopup("Select at least 3 grid cells");
    return;
  }
  localStorage.setItem("pictorialPassword", JSON.stringify(selected));
  resetGrid();
  showPopup("Password Set Successfully");
}

function verifyPassword(){
  const saved = localStorage.getItem("pictorialPassword");
  if(!saved){
    showPopup("No password found");
    return;
  }
  if(JSON.stringify(selected) === saved){
    showPopup("Access Granted");
  }else{
    showPopup("Access Denied");
  }
  resetGrid();
}

function resetGrid(){
  selected = [];
  document.querySelectorAll(".cell").forEach(c => c.classList.remove("active"));
}

// Image preview
document.getElementById("imgInput").addEventListener("change", e => {
  const file = e.target.files[0];
  if(file){
    preview.src = URL.createObjectURL(file);
    preview.style.display = "block";
  }
});
