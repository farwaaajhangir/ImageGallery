function upDate(element) {

    console.log("upDate event triggered");

    let imageDiv = document.getElementById("image");

    imageDiv.style.backgroundImage = "url('" + element.src + "')";
    imageDiv.style.backgroundSize = "cover";
    imageDiv.style.backgroundPosition = "center";

    imageDiv.innerHTML = element.alt;
}


function unDo() {

    console.log("unDo event triggered");

    let imageDiv = document.getElementById("image");

    imageDiv.style.backgroundImage = "none";
    imageDiv.style.backgroundColor = "white";

    imageDiv.innerHTML =
        "Hover over or focus on an image to display it here.";
}


function addTabFocus() {

    console.log("addTabFocus event triggered");

    let images = document.querySelectorAll(".gallery img");

    for (let i = 0; i < images.length; i++) {

        images[i].setAttribute("tabindex", "0");

        console.log("Tabindex added to image " + (i + 1));
    }
}


window.onload = addTabFocus;