/* 
- เรากำลังสร้างเกมอยู่ ตัวละครในเกมของเราสามารถที่จะทำ Action ดังต่อไปนี้
    1. โจมตีผู้เล่นอื่น
    2. วิ่งหนีผู้เล่นอื่น
- ให้เขียน function ที่ทำงานตามที่โจทย์กำหนด
*/

let damage = 30;
// Start Coding Here

//HOF ฟังก์ชันนี้สร้างเพื่อ
// function playerAction(callback) {
//     return callback(damage)
// }

// function attack(damage) {
//     return `💥 โจมตีสำเร็จ! สร้างความเสียหาย ${damage} แต้ม`
// }

// //
// function runAway() {
//     return `😨 หนีสำเร็จ! รอดตายหวุดหวิด!`
// }

const playerAction = (callbackAction) =>  callbackAction(damage);
const attack = (damage) => `💥 โจมตีสำเร็จ! สร้างความเสียหาย ${damage} แต้ม`
const runAway = () => `😨 หนีสำเร็จ! รอดตายหวุดหวิด!`

// เมื่อ function นี้ทำงานจะเห็นผลลัพธ์ดังนี้
console.log(playerAction(attack));  // 💥 โจมตีสำเร็จ! สร้างความเสียหาย 30 แต้ม
console.log(playerAction(runAway)); // 😨 หนีสำเร็จ! รอดตายหวุดหวิด!