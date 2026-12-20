const fs = require("fs");

// fs.writeFile("about.txt", "My name is Ridwan", (err) => {
//   if (err) {
//     console.log(err);
//   } else {
//     console.log("Name Add");
//   }
// });

// fs.appendFile("about.txt", "Age - 18", (err) => {
//   if (err) {
//     console.log(err);
//   } else {
//     console.log("Age add ");
//   }
// });

// fs.readFile("about.txt", "utf-8", (err, data) => {
//   if (err) {
//     console.log(err);
//   } else {
//     console.log(data);
//   }
// });

// fs.rename("about.txt", "profile.txt", (err) => {
//   if (err) {
//     console.log(err);
//   } else {
//     console.log("Successful");
//   }
// });

fs.unlink("profile.txt", (err) => {
  if (err) {
    console.log(err);
  } else {
    console.log("Successfully Delete");
  }
});
