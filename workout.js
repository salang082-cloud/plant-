const exercises =
document.querySelectorAll(".exercise");


// 오늘 날짜

const today =
new Date().toDateString();


const savedDate =
localStorage.getItem("workoutDate");



// 날짜가 바뀌면 운동 체크 초기화

if(savedDate !== today){

    localStorage.removeItem(
        "exerciseData"
    );


    localStorage.setItem(
        "workoutDate",
        today
    );

}





// 운동 체크 불러오기

let exerciseData =
JSON.parse(
localStorage.getItem("exerciseData")
) || [];





exercises.forEach((exercise,index)=>{


    if(exerciseData[index]){

        exercise.checked = true;

    }




    exercise.addEventListener(
    "change",
    ()=>{


        exerciseData[index] =
        exercise.checked;



        localStorage.setItem(
            "exerciseData",
            JSON.stringify(exerciseData)
        );



        checkWorkoutComplete();


    });


});







// 모든 운동 완료 확인

function checkWorkoutComplete(){


    let complete = true;



    exercises.forEach(exercise=>{


        if(!exercise.checked){

            complete = false;

        }


    });





    if(complete){

        saveWorkoutRecord();

    }


}







// 달력 기록 저장

function saveWorkoutRecord(){


    let days =
    JSON.parse(
    localStorage.getItem(
        "workoutDays"
    )
    ) || [];



    const now =
    new Date();



    const date =
    `${now.getFullYear()}-${now.getMonth()+1}-${now.getDate()}`;



    if(!days.includes(date)){


        days.push(date);



        localStorage.setItem(
            "workoutDays",
            JSON.stringify(days)
        );



        addEXP();



        alert(
        "🔥 오늘 운동 완료! 기록 저장!"
        );

    }


}







// 운동 완료 EXP

function addEXP(){


    let exp =
    Number(
    localStorage.getItem("EXP")
    ) || 0;



    exp += 30;



    localStorage.setItem(
        "EXP",
        exp
    );


}







// 운동 레벨 변경

function changeLevel(level){



    const text =
    document.getElementById(
        "workoutLevel"
    );



    if(level === 1){

        text.innerText =
        "🌱 Lv.1 입문자";

    }



    else if(level === 2){

        text.innerText =
        "💪 Lv.2 성장자";

    }



    else if(level === 3){

        text.innerText =
        "🔥 Lv.3 챌린저";

    }



    localStorage.setItem(
        "workoutLevel",
        level
    );


}






// 저장된 운동 레벨 불러오기

const savedLevel =
localStorage.getItem(
"workoutLevel"
);



if(savedLevel){

    changeLevel(
        Number(savedLevel)
    );

}