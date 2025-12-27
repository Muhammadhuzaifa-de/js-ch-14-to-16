var studentNames = [];
var studentNames = new Array();
var fruits = ["Apple", "Banana", "Mango"];
var numbers = [10, 20, 30, 40];
var flags = [true, false, true, false];
var mixedArray = ["Ali", 25, true, null];
var qualifications = [
    "SSC",
    "HSC",
    "BCS",
    "BS",
    "BCOM",
    "MS",
    "M. Phil.",
    "PhD"
];

document.write("<h2>Qualifications:</h2>");

for (var i = 0; i < qualifications.length; i++) {
    document.write((i + 1) + ") " + qualifications[i] + "<br>");
}
