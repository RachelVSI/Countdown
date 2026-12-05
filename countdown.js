"use strict";

let timer = null;

const getElement = selector => document.querySelector(selector);

document.addEventListener("DOMContentLoaded", () => {

    getElement("#countdown").addEventListener("click", () => {
        // cancel previous interval timer
        clearInterval(timer);
        
        const eventName = getElement("#event").value;
        const eventDateString = getElement("#date").value;  
        const messageLbl = getElement("#message");  

        // make sure user entered event and date 
        if (eventName == "" || eventDateString == "") {
            messageLbl.textContent = "Please enter both a name and a date.";
            return;
        }

        // convert event date string to Date object and check for validity
        const eventDate = new Date(eventDateString);
        if (eventDate.toString() == "Invalid Date") {
            messageLbl.textContent = "Please enter a valid date.";
            return;
        }

        // calculate days is now calculate time remaining
        const updateCountdown = () => {

            // calculate time remaining
            const today = new Date();
            const msFromToday = eventDate.getTime() - today.getTime();
            const secondsFromToday = Math.floor(msFromToday / 1000);

            // calculate days, hours, minutes, and seconds
            const days = Math.floor(secondsFromToday / 86400);
            const hours = Math.floor((secondsFromToday % 86400) / 3600);
            const minutes = Math.floor((secondsFromToday % 3600) / 60);
            const seconds = secondsFromToday % 60;

            const msForOneDay = 24 * 60 * 60 * 1000; // hrs * mins * secs * milliseconds  
            const daysToDate = Math.ceil( msFromToday / msForOneDay ); 

            // create and display message 
            const displayDate = eventDate.toDateString();
            let msg = "";
            if (daysToDate == 0) {
                msg = `Hooray! Today is ${eventName}! (${displayDate})`;
            } else if (daysToDate > 0) {
                msg = `${days} days, ${hours} hours, ${minutes} minutes, ${seconds} seconds until ${eventName} (${displayDate})`;
            } else if (daysToDate < 0) {
                msg = `${eventName} happened ${Math.abs(daysToDate)} 
                   day(s) ago. (${displayDate})`;
            }
            messageLbl.textContent = msg;

            // stop timer when event is reached or has passed
            if (daysToDate <= 0) {
                clearInterval(timer);
            }
        };
        // start countdown timer
        timer = setInterval(updateCountdown, 1000);
        updateCountdown();
    });

    // set focus on first text box
    getElement("#event").focus();
});