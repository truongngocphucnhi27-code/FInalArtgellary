function upDate(previewPic){

    let imageBox = document.getElementById("image");

    imageBox.innerHTML = previewPic.alt;

    imageBox.style.backgroundImage = `url(${previewPic.src})`;

}

function unDo(){

    let imageBox = document.getElementById("image");

    imageBox.innerHTML = "Hover over an image below to display here.";

    imageBox.style.backgroundImage = "url('')";

}
function addTabFocus(){

    console.log("Gallery loaded");

    const previews = document.querySelectorAll(".preview");

    for(let i = 0; i < previews.length; i++){

        previews[i].setAttribute("tabindex","0");

    }

}