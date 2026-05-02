let refElem=document.getElementById("ref");
let milSec=0;
let sec=0;
let min=0;
let interval=null;
let isTimerStarted=false;
function start(){
    if (isTimerStarted == true) {
        return;
    }
    isTimerStarted=true;
    function fun(){
        milSec+=100;
        if(milSec>=1000){
            sec++;
            milSec=0;
        }
          if(sec>=60){
            min++;
            sec=0;
        }
        let secZero=sec>9?"":"0";
        let minZero=min>9?"":"0";
        refElem.innerText=`${minZero}${min} : ${secZero}${sec} : ${milSec}`;
    }
    interval=setInterval(fun,100);


}


function stop() {
    clearInterval(interval);
    isTimerStarted=false;
}


function reset() {
    isTimerStarted=false;
    clearInterval(interval);
    milSec=0;
    sec=0;
    min=0;
    refElem.innerText = `00 : 00 : 000`;
}