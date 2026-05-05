let selectedPlayer = "";

function spinBottle() {
  let names = document.getElementById("players").value.split(",");
  let randomIndex = Math.floor(Math.random() * names.length);
  selectedPlayer = names[randomIndex].trim();

  document.getElementById("result").innerHTML =
    "Bottle points to: " + selectedPlayer;

  document.getElementById("question").innerHTML = "";
}

function showTruth() {
  let truths = [
    "Who is your crush?",
    "What is your biggest secret?",
    "What is your most embarrassing moment?",
    "Have you ever lied to your best friend?",
    "Who was your first love?"
  ];

  let randomTruth = truths[Math.floor(Math.random() * truths.length)];
  document.getElementById("question").innerHTML =
    selectedPlayer + ", Truth: " + randomTruth;
}

function showDare() {
  let dares = [
    "Dance for 30 seconds.",
    "Sing a song loudly.",
    "Do 10 push-ups.",
    "Act like a monkey.",
    "Call a friend and say I love pizza."
  ];

  let randomDare = dares[Math.floor(Math.random() * dares.length)];
  document.getElementById("question").innerHTML =
    selectedPlayer + ", Dare: " + randomDare;
}