let tuoi = parseFloat(prompt("Nhập tuổi:"));
let vaitro = prompt("Vai trò (admin/user/guest):".toLowerCase());
let quyentruycap;
if (vaitro === "admin"){
    console.log("Được truy cập");
}else if(vaitro === "user" && tuoi >= 18){
    console.log("Được truy cập");
}else {vaitro === "guest"
    console.log("Không được");
}
