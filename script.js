// lets write js for Shipra assistant
let btn = document.querySelector("#btn");
let content = document.querySelector("#content");
let voice = document.querySelector("#voice");

function speak(text) {
  let text_speak = new SpeechSynthesisUtterance(text);
  text_speak.rate = 1;
  text_speak.pitch = 1;
  text_speak.volume = 1;
  text_speak.lang = "hi-GB";
  window.speechSynthesis.speak(text_speak);
}

function wishMe() {
  let day = new Date();
  let hours = day.getHours();
  console.log(hours);

  if (hours >= 0 && hours < 12) {
    speak("Good Morning Sir\n");
  } else if (hours >= 12 && hours < 17) {
    speak("Good Afternoon Sir\n");
  } else if (hours >= 17 && hours < 21) {
    speak("Good Evening Sir\n");
  } else {
    speak("Good Night Sir\n");
  }
}

let isGreetingSpoken = false;

document.addEventListener("mousedown", (event) => {
  if (!isGreetingSpoken && !event.target.closest("#btn")) {
    wishMe();
    isGreetingSpoken = true;
  }
});

let speechRecognition =
  window.SpeechRecognition || window.webkitSpeechRecognition;
let recognition = new speechRecognition();
recognition.onresult = (event) => {
  let currentIndex = event.resultIndex;
  let transcript = event.results[currentIndex][0].transcript;
  content.innerText = transcript;
  takecommand(transcript.toLowerCase());
};

btn.addEventListener("click", () => {
  recognition.start();
  btn.style.display = "none";
  voice.style.display = "block";
});

function takecommand(message) {
  btn.style.display = "flex";
  voice.style.display = "none";

  let cleanedMessage = message.replace(/shipra|shifra/gi, "").trim();

  if (
    cleanedMessage.includes("good morning sir") ||
    cleanedMessage.includes("good afternoon sir") ||
    cleanedMessage.includes("good evening sir") ||
    cleanedMessage.includes("good night sir")
  ) {
    return;
  }

  if (
    cleanedMessage.includes("hello") ||
    cleanedMessage.includes("hey") ||
    cleanedMessage.includes("hi") ||
    cleanedMessage.includes("hii")
  ) {
    speak("hello sir, what can i help you?");
  } else if (
    cleanedMessage.includes("who are you") ||
    cleanedMessage.includes("hu r u")
  ) {
    speak("i am a virtual assistant, created by satyam sir");
  } else if (cleanedMessage.includes("open youtube")) {
    speak("opening youtube");
    window.open("https://www.youtube.com", "_blank");
  } else if (cleanedMessage.includes("open facebook")) {
    speak("opening facebook");
    window.open("https://www.facebook.com", "_blank");
  } else if (cleanedMessage.includes("open instagram")) {
    speak("opening instagram");
    window.open("https://www.instagram.com", "_blank");
  } else if (cleanedMessage.includes("open linkedin")) {
    speak("opening linkedin");
    window.open("https://www.linkedin.com/in/", "_blank");
  } else if (cleanedMessage.includes("open google")) {
    speak("opening google");
    window.open("https://www.google.com/", "_blank");
  } else if (cleanedMessage.includes("open calculator")) {
    speak("opening calculator");
    window.open("calculator://");
  } else if (cleanedMessage.includes("open whatsapp")) {
    speak("opening whatsapp");
    window.open("whatsapp://");
  } else if (cleanedMessage.includes("time")) {
    let time = new Date().toLocaleString(undefined, {
      hour: "numeric",
      minute: "numeric",
    });
    speak(time);
  } else if (cleanedMessage.includes("date")) {
    let date = new Date().toLocaleString(undefined, {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
    speak(date);
  } else {
    let finalText =
      "this is what i found on the internet regarding " + cleanedMessage;
    speak(finalText);
    window.open(`https://www.google.com/search?q=${cleanedMessage}`, "_blank");
  }
}
