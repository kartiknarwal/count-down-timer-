const endDate ="22 MAY 2024 11:40 AM"

document.getElementById("end-date").innerText = endDate;
const inputs =document.querySelectorAll("input")

function clock() {
    const end =new Date(endDate);
    const now =new Date()
    const diff =(end-now )/1000;
    if(diff <0) return;
    const days= Math.floor(diff /3600/24);
    const hours = Math.floor(diff / 3600) % 24;  // 1 hr = 60 min * 60 sec = 3600 sec
    const minutes = Math.floor(diff / 60) % 60;  // 1 min = 60 sec
    const seconds = Math.floor(diff % 60);  // Remaining seconds


    inputs[0].value = days;
    inputs[1].value = hours;
    inputs[2].value = minutes;
    inputs[3].value =seconds;
    console.log(seconds);

    //convert into days
}

//initial call
clock()
setInterval(clock, 1000);


/* for days*
 * 1 day =24 hrs
 * 1 hr =60 min
 * 60 min =3600 sec
 */