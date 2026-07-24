const targetDate = new Date("2026-08-14");


// D-Day

function updateDday(){

    const today = new Date();

    const gap = targetDate - today;


    const day = Math.ceil(
        gap / (1000 * 60 * 60 * 24)
    );


    document.getElementById("dday").innerText =
    "D-" + day;

}


updateDday();






// 오늘 체크리스트

const tasks =
document.querySelectorAll(".task input");



const today =
new Date().toDateString();



const savedDate =
localStorage.getItem("checkDate");





// 날짜가 바뀌면 체크리스트만 초기화

if(savedDate !== today){


    for(let i = 0; i < tasks.length; i++){

        localStorage.removeItem(
            "task" + i
        );

    }



    localStorage.setItem(
        "checkDate",
        today
    );


}







// 저장된 체크 불러오기

tasks.forEach((task,index)=>{


    const saved =
    localStorage.getItem(
        "task" + index
    );


    if(saved === "true"){

        task.checked = true;

    }




    task.addEventListener(
    "change",
    ()=>{


        localStorage.setItem(
            "task" + index,
            task.checked
        );


        updateProgress();


    });


});








// 진행률

function updateProgress(){


    let complete = 0;



    tasks.forEach(task=>{


        if(task.checked){

            complete++;

        }


    });





    const percent =
    Math.round(
        complete / tasks.length * 100
    );



    document.getElementById("progress")
    .style.width =
    percent + "%";



    document.getElementById("percent")
    .innerText =
    percent + "% 완료";



    updateLevel(percent);


}








// 레벨

function updateLevel(percent){


    let level;



    if(percent === 100){

        level =
        "🔥 Lv.5 방학 마스터";

    }


    else if(percent >= 75){

        level =
        "💪 Lv.4 노력가";

    }


    else if(percent >= 50){

        level =
        "⚡ Lv.3 성장 중";

    }


    else if(percent >= 25){

        level =
        "🌱 Lv.2 발전 중";

    }


    else{

        level =
        "🌱 Lv.1 새싹";

    }




    document.getElementById("level")
    .innerText =
    level;


}






updateProgress();