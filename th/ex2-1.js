/* 
- เรากำลังพัฒนาระบบแจ้งเตือน (Notification System) อยู่ ระบบแจ้งเตือนของเราสามารถที่จะทำ Action ดังต่อไปนี้
    1. แจ้งเตือนกรณีสร้างโพสสำเร็จ
    2. แจ้งเตือนกรณีมีคนมากดไลค์
    3. แจ้งเตือนกรณีมีคนมาคอมเมนต์
    4. แจ้งเตือนกรณีมีคนแชร์โพส
- ให้เขียน function ที่ทำงานตามที่โจทย์กำหนด
*/

// Start Coding Here

//ฟังก์ชัน hof ใช้เพื่อรอ เรียก excecute ฟังก์ชันแจ้งเตือนต่างๆ
// function  sendNotification(callback) {
//     return callback()
// }
// ที่ไม่ใส่พารามิเตอร์อะไรเพราะ ไม่มีค่า input ให้ใส่เข้าไป
// function  postCreated() {
//     return `📝 แจ้งเตือน: โพสต์ของคุณถูกสร้างสำเร็จ!`
// }
// function  postLiked() {
//     return `👍 แจ้งเตือน: มีคนมากดไลค์โพสต์ของคุณ!`
// }
// function  postCommented() {
//     return `💬 แจ้งเตือน: มีคนมาคอมเมนต์ในโพสต์ของคุณ!`
// }
// function  postShared() {
//     return `🔄 แจ้งเตือน: มีคนแชร์โพสต์ของคุณ!`
// }

const sendNotification = (notification) => notification();
const postCreated = () => `📝 แจ้งเตือน: โพสต์ของคุณถูกสร้างสำเร็จ!`
const postLiked = () => `👍 แจ้งเตือน: มีคนมากดไลค์โพสต์ของคุณ!`
const postCommented = () => `💬 แจ้งเตือน: มีคนมาคอมเมนต์ในโพสต์ของคุณ!`
const postShared = () => `แจ้งเตือน: มีคนแชร์โพสต์ของคุณ!`

// เมื่อ function นี้ทำงานจะเห็นผลลัพธ์ดังนี้
console.log(sendNotification(postCreated));   // 📝 แจ้งเตือน: โพสต์ของคุณถูกสร้างสำเร็จ!
console.log(sendNotification(postLiked));     // 👍 แจ้งเตือน: มีคนมากดไลค์โพสต์ของคุณ!
console.log(sendNotification(postCommented)); // 💬 แจ้งเตือน: มีคนมาคอมเมนต์ในโพสต์ของคุณ!
console.log(sendNotification(postShared));    // 🔄 แจ้งเตือน: มีคนแชร์โพสต์ของคุณ!