// Button changes the welcome message.
const messageButton = document.querySelector("#messageButton");
const welcomeMessage = document.querySelector("#welcomeMessage");

messageButton.addEventListener("click", function () {
    welcomeMessage.textContent =
        "Thanks for visiting my website! I enjoy gaming, technology, and learning new coding skills.";
});

// Change an element's style in real time as the user types.
const colorInput = document.querySelector("#colorInput");
const colorMessage = document.querySelector("#colorMessage");

colorInput.addEventListener("input", function () {
    if (colorInput.value.trim().length > 0) {
        colorMessage.style.backgroundColor = "#c5e8c8";
        colorMessage.textContent =
            "Great job! Your input is changing the appearance of this page.";
    } else {
        colorMessage.style.backgroundColor = "transparent";
        colorMessage.textContent =
            "Your typing will change this section's appearance!";
    }
});

// Add new list items and allow list items to be removed.
const itemInput = document.querySelector("#itemInput");
const addButton = document.querySelector("#addButton");
const favoriteList = document.querySelector("#favoriteList");
const listFeedback = document.querySelector("#listFeedback");

function addRemoveButton(listItem) {
    const removeButton = document.createElement("button");
    removeButton.textContent = "Remove";
    removeButton.type = "button";
    removeButton.classList.add("removeButton");

    removeButton.addEventListener("click", function () {
        listItem.remove();
        listFeedback.textContent = "Item removed.";
    });

    listItem.appendChild(removeButton);
}

// Add remove buttons to the starter list.
favoriteList.querySelectorAll("li").forEach(function (listItem) {
    const existingButton = listItem.querySelector(".removeButton");

    if (existingButton) {
        existingButton.addEventListener("click", function () {
            listItem.remove();
            listFeedback.textContent = "Item removed.";
        });
    } else {
        addRemoveButton(listItem);
    }
});

function addFavoriteItem() {
    const newItemText = itemInput.value.trim();

    if (newItemText === "") {
        listFeedback.textContent = "Please type something before adding an item.";
        itemInput.focus();
        return;
    }

    const newListItem = document.createElement("li");
    newListItem.appendChild(document.createTextNode(newItemText));
    addRemoveButton(newListItem);
    favoriteList.appendChild(newListItem);

    itemInput.value = "";
    listFeedback.textContent = "Your item was added to the list!";
    itemInput.focus();
}

addButton.addEventListener("click", addFavoriteItem);

// Allow the Enter key to add an item too.
itemInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        addFavoriteItem();
    }
});
