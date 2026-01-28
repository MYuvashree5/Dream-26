
// let MAX_MEMBERS = 0;
// let membersJoined = 0;

// function updateMaxMembers() {
//     const totalAmount = parseFloat(document.getElementById("totalAmount").value);
//     if (isNaN(totalAmount) || totalAmount <= 0) {
//         alert("Enter a valid total amount");
//         return;
//     }

//     MAX_MEMBERS = Math.floor(totalAmount / 50);
//     membersJoined = 0; 

//     document.getElementById("status").innerText = "Members Joined: " + membersJoined + "/" + MAX_MEMBERS;
//     document.getElementById("maxMembersDisplay").innerText = "Max Members: " + MAX_MEMBERS;
//     document.getElementById("resultArea").innerHTML = "";
// }
// document.getElementById("totalAmount").addEventListener("input", updateMaxMembers);

// function joinMember() {
//     if (MAX_MEMBERS === 0) {
//         alert("Enter total amount first");
//         return;
//     }

//     if (membersJoined < MAX_MEMBERS) {
//         membersJoined++;
//         document.getElementById("status").innerText = "Members Joined: " + membersJoined + "/" + MAX_MEMBERS;

//         if (membersJoined === MAX_MEMBERS) {
//             alert("All Members Joined Successfully");
//         }
//     } else {
//         alert("Maximum members reached");
//     }
// }

// function adminRelease() {
//     if (membersJoined < MAX_MEMBERS) { alert("All members not joined yet");
//         return;
//     }

//     const totalAmount = parseFloat(document.getElementById("totalAmount").value);
//     if (isNaN(totalAmount) || totalAmount <= 0) { alert("Enter a valid total amount");
//         return;
//     }

//     const weights = { m1:12, m2:10, m3:8, "4-9":6, "10-15":4 };
//     const totalWeight = Object.values(weights).reduce(function(a,b){ return a+b; }, 0);

//     const m1 = parseInt((totalAmount *weights.m1 / totalWeight));
//     const m2 = parseInt((totalAmount * weights.m2 / totalWeight));
//     const m3 = parseInt((totalAmount * weights.m3 / totalWeight));

// // 4-9 members calculation (=> ex: 1000 * 6 / 40 => 150)
// const group4_9_total = totalAmount * weights["4-9"] / totalWeight;
// const group4_9_count = Math.min(6, MAX_MEMBERS - 3);
// const group4_9_per_member = Math.floor(group4_9_total / group4_9_count); 

// // 10-15 members calculation
// const group10_15_total = totalAmount * weights["10-15"] / totalWeight;
// const group10_15_count = Math.min(6, MAX_MEMBERS - 9);
// const group10_15_per_member = Math.floor(group10_15_total / group10_15_count); 

//     var html = "<h2 class='amount'> Total Amount: " + totalAmount + "</h2>";

//     html += "<table><tr> <th>Member</th> <th>Amount</th> </tr>";
//     // if (MAX_MEMBERS >= 1) html += "<tr> <td style='color: red;'>Member 1</td> <td>" + m1 + "</td> </tr>";
//         if (MAX_MEMBERS >= 1) html += "<tr> <td>Member 1</td> <td>" + m1 + "</td> </tr>";

//     if (MAX_MEMBERS >= 2) html += "<tr> <td>Member 2</td> <td>" + m2 + "</td> </tr>";
//     if (MAX_MEMBERS >= 3) html += "<tr> <td>Member 3</td> <td>" + m3 + "</td> </tr>";
//     html += "</table>";

  
//     if (group4_9_count > 0) {
//         html += "<h3>Members 4-9 (Total " + group4_9_total.toFixed(2) + ")</h3>";
//         html +="<table><tr> <th>Member</th> <th>Amount</th></tr>";
//         for(var i=4; i<4+group4_9_count; i++){
//             html += "<tr> <td>Member" +i+ "</td> <td>" + group4_9_per_member + "</td> </tr>";
//         }
//         html += "</table>";
//     }

//     if (group10_15_count > 0) {
//         html += "<h3>Members 10-15 (Total " + group10_15_total.toFixed(2) + ")</h3>";
//         html += "<table><tr> <th>Member</th> <th>Amount</th> </tr>";

//         for(var i=10; i<10 + group10_15_count; i++){
//             html += "<tr><td>Member" +i+ "</td>  <td>" + group10_15_per_member + "</td></tr>";
//         }
//         html += "</table>";
//     }

//     html += "<p><b>Split Completed Successfully</b></p>";
//     document.getElementById("resultArea").innerHTML = html;
// }


