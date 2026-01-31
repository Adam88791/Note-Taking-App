// Select elements
// Elements for adding and closing the note input section
const addNoteBtn = document.querySelector('.addnote');
const closeBtn = document.querySelector('#cancel-btn');
const saveBtn = document.querySelector('#save-note');
const editBtn = document.getElementById("edit-btn");
editBtn.style.display = "none";
// The section that contains the input fields for adding a new note
const addInputSection = document.getElementById('addinput');
// The main content section where notes will be displayed
const contentSection = document.querySelector("#content");
// Input fields for note title and content
const titleInput = document.getElementById("note-title");
const contentInput = document.getElementById("note-content");
// Category span elements 
const categorySpans = document.querySelectorAll(".category-span");
// serch buttons
const searchButtons = document.querySelectorAll(".searchbuttons button");

// create the colors object
let colors = {
    Personal:"#f14134ff",
    Work:"#16aec2ff",
    Ideas:"#f2a900ff",
    Reminder:"#6e6e6eff"
}
// set background color for each category span in the add inputs section
categorySpans.forEach( span => {
    span.style.backgroundColor = colors[span.dataset.category];
});




// ########################################################
// set background color for each search button based on category
searchButtons.forEach( button => button.style.backgroundColor = colors[button.dataset.category] );

// search button functionality
searchButtons.forEach(button => {
    button.addEventListener("click" , () => {
        const category = button.textContent.trim().toLowerCase();
        // Filter note items based on selected category
        document.querySelectorAll(".note-item").forEach( note => {
            if (category === "all notes") {
                note.style.display = "block";
            } else if (note.dataset.category.toLowerCase() === category) {
                note.style.display = "block";
            } else {
                note.style.display = "none";
            }
        });
    });
});




// ################################################################
// Show the add input section when the "Add Note" button is clicked
addNoteBtn.addEventListener('click', () => {
    addInputSection.classList.add('active');
    categorySpans.forEach(span => span.classList.remove("clicked"));
});



// ################################################
// Cancel button functionality
closeBtn.addEventListener('click', () => {
    // Hide the add input section after canceling
    addInputSection.classList.remove('active');
    // Clear input fields after saving
    titleInput.value = "";
    contentInput.value = "";
});



// #####################################
// function to get the selected category sapn

let selectedCategory = null;

function categoryChoice () {
    categorySpans.forEach( span => {
        span.addEventListener("click" , () => {
            categorySpans.forEach( sp => {
                sp.classList.remove("clicked");
            });
            span.classList.add("clicked");
            selectedCategory = span.textContent;
        });
    });
}
// call the category choice function
categoryChoice();



// ##################################################
// the save function that will save the inputs values and save the item in the UI
saveBtn.addEventListener("click" , () => {

    // inputs validation
    if (!inputsValidation()) return;

    // Create the detailles object and add its values sources
    let note = {
        id: Date.now(),
        title:titleInput.value,
        content:contentInput.value,
        category:selectedCategory || "General"
    }
    // call the create note card function
    createNoteCrad(note);
    // call the save to local storage function
    saveToLocalStorage(note);
    // Hide the add input section after saving
    addInputSection.classList.remove('active');
    // Clear input fields after saving
    titleInput.value = "";
    contentInput.value = "";
});



// ################################
// function to create the note card

// this variable will be using in the editinlocalstorage function
let idVar = null;

function createNoteCrad(note) {

    // create the card main div
    const noteItem = document.createElement("div");
    noteItem.classList.add("note-item");
    noteItem.dataset.category = note.category;
    noteItem.dataset.id = note.id;

    // create the card title div
    const cardTitle = document.createElement("div");
    cardTitle.classList.add("card-title");
    const cardTitleText = document.createElement("h2");
    cardTitleText.innerHTML = note.title;
    cardTitle.appendChild(cardTitleText);
    noteItem.appendChild(cardTitle);

    // create the icons div
    const iconsDiv = document.createElement("div");
    iconsDiv.classList.add("icons");

    // edit icon
    const editIcon = document.createElement("i");
    editIcon.classList.add("fa-solid" , "fa-pen-to-square" , "edit-icon");
    // edit icon functionality
    editIcon.addEventListener("click" , () => {
        idVar = note.id;
        addInputSection.classList.add('active');
        titleInput.value = note.title;  
        contentInput.value = note.content;
        categorySpans.forEach(span => {
            span.classList.remove("clicked");
            if(span.dataset.category === note.category){
                span.classList.add("clicked");
            }
        });
        saveBtn.style.display = "none";
        editBtn.style.display = "block";
    });

    // delete icon
    const deleteIcon = document.createElement("i");
    deleteIcon.classList.add("fa-solid" , "fa-trash" , "delete-icon");
    // delete icon functionality
    deleteIcon.addEventListener( "click" , () => {
        deleteFunction(noteItem , note.id);
    });

    // append icons to the icons div
    iconsDiv.appendChild(editIcon);
    iconsDiv.appendChild(deleteIcon);
    cardTitle.appendChild(iconsDiv);

    // create the note card content div
    const noteContent = document.createElement("p");
    noteContent.innerHTML = note.content;
    noteItem.appendChild(noteContent);

    // create the item card catogorey span
    const noteCategory = document.createElement("span");
    noteCategory.classList.add("note-category");
    noteCategory.innerHTML =  note.category;
    // set background color based on category
    noteCategory.style.backgroundColor = colors[note.category];
    noteItem.appendChild(noteCategory);

    // append the note item to the content section
    contentSection.prepend(noteItem);
}



// #################################
// the edit in localStorage function
function editInLocalStorage(id) {
    let editElementsArray = JSON.parse(localStorage.getItem("notes"));
    editElementsArray = editElementsArray.map(item => {
        if(item.id == id) {
            item.title = titleInput.value;
            item.content = contentInput.value;
            item.category = selectedCategory || "General";
        }
        return item
    })
    localStorage.setItem("notes" , JSON.stringify(editElementsArray));
    location.reload();
}
// link the function with the saveeditbutton
editBtn.addEventListener("click" , () => {
    editInLocalStorage(idVar);
})


// #####################################################
// the delete function (delete note from UI and storage)
function deleteFunction(noteItem , id) {
    let removeItemsArray = JSON.parse(localStorage.getItem("notes"));
    removeItemsArray = removeItemsArray.filter(item => item.id != id);
    localStorage.setItem("notes" , JSON.stringify(removeItemsArray));
    noteItem.remove();
}


// ######################################
// function to save notes to local storage
function saveToLocalStorage(note) {
    let saveArray = JSON.parse(localStorage.getItem("notes")) || [];

    saveArray.push(note);

    localStorage.setItem("notes" , JSON.stringify(saveArray));
}


// ########################################
// function to load notes from local storage
window.onload = loadFromLocalStorage;

function loadFromLocalStorage()  {
    let loadedArray = JSON.parse(localStorage.getItem("notes"));

    loadedArray.forEach(note => {
        createNoteCrad(note);
    })
}


// #######################################
// inputs validation

function inputsValidation () {
    if(titleInput.value == "") {
        alert("Title Is Required");
        titleInput.focus();
        return false
    }
    if(contentInput.value == "") {
        alert("Content Is Required");
        contentInput.focus();
        return false
    }

    return true
}