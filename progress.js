const input = document.getElementById("photoInput");
const preview = document.getElementById("preview");
const gallery = document.getElementById("gallery");
const dateText = document.getElementById("date");


let selectedImage = "";


// 날짜 표시

const today = new Date();

dateText.innerText =
"📅 " + today.toLocaleDateString();




// 사진 선택

input.addEventListener(
"change",
function(){

    const file = this.files[0];


    if(file){

        const reader = new FileReader();


        reader.onload = function(e){

            selectedImage = e.target.result;

            preview.src = selectedImage;

            preview.style.display = "block";

        }


        reader.readAsDataURL(file);

    }

});





// 사진 저장

function savePhoto(){


    if(selectedImage === ""){

        alert("사진을 먼저 선택해주세요!");

        return;

    }



    let photos =
    JSON.parse(
    localStorage.getItem("photos")
    ) || [];



    photos.push({

        image:selectedImage,

        date:
        new Date().toLocaleDateString()

    });



    localStorage.setItem(
        "photos",
        JSON.stringify(photos)
    );



    alert("변화 기록 저장 완료!");

    showPhotos();


}




// 저장된 사진 표시

function showPhotos(){


    gallery.innerHTML = "";


    let photos =
    JSON.parse(
    localStorage.getItem("photos")
    ) || [];



    photos.reverse()
    .forEach(photo=>{


        const div =
        document.createElement("div");



        div.innerHTML = `

        <img src="${photo.image}"
        style="
        width:100%;
        border-radius:20px;
        margin-top:15px;
        ">

        <p>
        📅 ${photo.date}
        </p>

        `;



        gallery.appendChild(div);


    });


}




showPhotos();