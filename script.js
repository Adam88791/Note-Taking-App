// Select DOM elements
// Elements for adding and closing the note input section
const addNoteBtn = document.querySelector('.addnote');
const closeBtn = document.querySelector('#cancel-btn');
const saveBtn = document.querySelector('#save-note');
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
// set background color for each search button based on category
searchButtons.forEach( button => {
    if(button.innerHTML.includes("Personal")) {
        button.style.backgroundColor = "#f14134ff";
    }
    else if(button.innerHTML.includes("Work")) {
        button.style.backgroundColor = "#16aec2ff";
    }
    else if(button.innerHTML.includes("Ideas")) {
        button.style.backgroundColor = "#f2a900ff";
    }
    else if(button.innerHTML.includes("Reminder")) {
        button.style.backgroundColor = "#6e6e6eff";
    }
});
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

// Show the add input section when the "Add Note" button is clicked
addNoteBtn.addEventListener('click', () => {
    addInputSection.classList.add('active');
});


let titleV = null;
let contentV = null;
// Hide the add input section when the "Cancel" button is clicked
closeBtn.addEventListener('click', () => {
    // addInputSection.classList.remove('active');
    // Get the values from the input fields and add it to the note card elements
    let titleValue = titleV || titleInput.value;
    let contentValue = contentV || contentInput.value;
    // call the create note card function
    createNoteCrad(titleValue , contentValue , selectedCategory);
    // call the save to local storage function
    saveToLocalStorage(titleValue , contentValue , selectedCategory );
    // Hide the add input section after saving
    addInputSection.classList.remove('active');
    // Clear input fields after saving
    titleInput.value = "";
    contentInput.value = "";
});

// function to get the selected category

let selectedCategory = null;
// let saveWithId = null;


function categoryChoice () {
    categorySpans.forEach( span => {
        span.addEventListener("click" , () => {
                categorySpans.forEach( sp => {
                    sp.classList.remove("clicked");
                });
            span.classList.toggle("clicked");
            selectedCategory = span.textContent;
        });
    });
}
// call the category choice function
categoryChoice();

// set background color for each category span in the add input section
categorySpans.forEach( span => {
    if(span.innerHTML === "Work") {
        span.style.backgroundColor = "#16aec2ff";
    } else if (span.innerHTML === "Personal") {
        span.style.backgroundColor = "#f14134ff";
    } else if (span.innerHTML === "Ideas") {
        span.style.backgroundColor = "#f2a900ff";
    } else if (span.innerHTML === "Reminder") {
        span.style.backgroundColor = "#6e6e6eff";
    }
});

// the save function that will save the note inputs and category
saveBtn.addEventListener("click" , () => {
    // Get the values from the input fields and add it to the note card elements
    let titleValue = titleInput.value;
    let contentValue = contentInput.value;
    // call the create note card function
    createNoteCrad(titleValue , contentValue , selectedCategory);
    // call the save to local storage function
    saveToLocalStorage(titleValue , contentValue , selectedCategory );
    // Hide the add input section after saving
    addInputSection.classList.remove('active');
    // Clear input fields after saving
    titleInput.value = "";
    contentInput.value = "";
});

// function to create the note card


function createNoteCrad(titleValue, contentValue , categoryValue , noteId) {


    // create the card main div
    const noteItem = document.createElement("div");
    noteItem.classList.add("note-item");
    noteItem.dataset.category = categoryValue;
    noteItem.setAttribute("id", noteId || Date.now().toString());

    // create the card title div
    const cardTitle = document.createElement("div");
    cardTitle.classList.add("card-title");
    const cardTitleText = document.createElement("h2");
    cardTitleText.innerHTML = titleValue || "Sample Note Title";
    cardTitle.appendChild(cardTitleText);
    noteItem.appendChild(cardTitle);

    // create the icons div
    const iconsDiv = document.createElement("div");
    iconsDiv.classList.add("icons");

    // edit icon
    const editIcon = document.createElement("i");
    editIcon.classList.add("fa-solid");
    editIcon.classList.add("fa-pen-to-square");
    editIcon.classList.add("edit-icon");
    // edit icon functionality
    editIcon.addEventListener("click" , () => {
        addInputSection.classList.add('active');
        titleInput.value = cardTitleText.innerHTML;  
        contentInput.value = noteContent.innerHTML;
        titleV = cardTitleText.innerHTML;
        contentV = noteContent.innerHTML;
        // remove the note item being edited
        noteItem.remove();
        localStorage.removeItem(noteItem.id);
    });

    // delete icon
    const deleteIcon = document.createElement("i");
    deleteIcon.classList.add("fa-solid");
    deleteIcon.classList.add("fa-trash");
    // delete icon functionality
    deleteIcon.classList.add("delete-icon");
    deleteIcon.addEventListener( "click" , () => {
        noteItem.remove();
        localStorage.removeItem(noteItem.id);
    });

    // append icons to the icons div
    iconsDiv.appendChild(editIcon);
    iconsDiv.appendChild(deleteIcon);
    cardTitle.appendChild(iconsDiv);

    // create the card content div
    const noteContent = document.createElement("p");
    noteContent.innerHTML = contentValue || "This is a sample note content.";
    noteItem.appendChild(noteContent);

    // create the item card catogorey span
    const noteCategory = document.createElement("span");
    noteCategory.classList.add("note-category");
    noteCategory.innerHTML =  categoryValue || "General";
    // set background color based on category
    if (categoryValue === "Work") {
        noteCategory.style.backgroundColor = "#16aec2ff";
    } else if (categoryValue === "Personal") {
        noteCategory.style.backgroundColor = "#f14134ff";
    } else if (categoryValue === "Ideas") {
        noteCategory.style.backgroundColor = "#f2a900ff";
    } else if (categoryValue === "Reminder") {
        noteCategory.style.backgroundColor = "#6e6e6eff";
    }
    noteItem.appendChild(noteCategory);

    // append the note item to the content section
    contentSection.prepend(noteItem);
}



// function to save notes to local storage
function saveToLocalStorage(titleValue , contentValue , selectedCategory) {
    let saveWithId = Date.now().toString();
    let note = {
        id : saveWithId,
        title : titleValue,
        content: contentValue,
        category : selectedCategory
    };

    localStorage.setItem(note.id , JSON.stringify(note));
}


// function to load notes from local storage
window.onload = loadFromLocalStorage;

function loadFromLocalStorage()  {
    // to avoid duplicates
    const seen = new Set();

    for (let i = 0; i < localStorage.length; i++) {

        // get the key at index i
        const key = localStorage.key(i);
        // parse the note object
        try {

            const note = JSON.parse(localStorage.getItem(key));
            if (!note || typeof note !== 'object') continue;
            const norm = ((note.title || '').trim().toLowerCase() + '|' +
                        (note.content || '').trim().toLowerCase() + '|' +
                        (note.category || '').trim().toLowerCase());
            // check for duplicates
            if (seen.has(norm)) continue;
            seen.add(norm);
            createNoteCrad(note.title, note.content, note.category, note.id);
            // createNoteCrad(note.title, note.content, note.category);

        } catch (e) {

            // ignore non-JSON or malformed entries
            continue;
            
        }
    }
}

