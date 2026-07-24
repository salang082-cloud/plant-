const calendar = document.getElementById("calendar");
const count = document.getElementById("count");


// 현재 날짜

const today = new Date();

const year = today.getFullYear();
const month = today.getMonth();



// 운동 기록 저장

let workoutDays =
JSON.parse(
localStorage.getItem("workoutDays")
) || [];




// 달력 만들기

function createCalendar(){


    calendar.innerHTML = "";


    const firstDay =
    new Date(year, month, 1)
    .getDay();


    const lastDate =
    new Date(year, month + 1, 0)
    .getDate();



    for(let i = 0; i < firstDay; i++){

        const empty =
        document.createElement("div");

        calendar.appendChild(empty);

    }



    for(let day = 1; day <= lastDate; day++){


        const date =
        document.createElement("div");


        date.innerText = day;



        date.style.padding = "12px";
        date.style.textAlign = "center";
        date.style.borderRadius = "10px";
        date.style.cursor = "pointer";



        const dateKey =
        `${year}-${month+1}-${day}`;



        if(workoutDays.includes(dateKey)){

            date.innerText =
            "🔥" + day;

        }



        date.onclick = ()=>{


            if(workoutDays.includes(dateKey)){


                workoutDays =
                workoutDays.filter(
                    d => d !== dateKey
                );


            }

            else{


                workoutDays.push(dateKey);


            }



            localStorage.setItem(
                "workoutDays",
                JSON.stringify(workoutDays)
            );


            createCalendar();

            updateCount();


        };


        calendar.appendChild(date);


    }


}




// 운동 횟수 표시

function updateCount(){


    count.innerText =
    workoutDays.length + "일";

}



createCalendar();

updateCount();