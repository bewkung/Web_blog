import express from "express";
import bodyParser from "body-parser";
import {fileURLToPath} from 'url'; 
import { dirname,join } from "path";

const __dirname = dirname(fileURLToPath(import.meta.url)); 
const indexPath = join(__dirname, "views/index.ejs"); 
const homePath = join(__dirname, "views/blogList.ejs"); 
const blogDetailsPath = join(__dirname, "views/blogDetails.ejs"); 

const app = express();
const port = 3000;
app.use(express.static("public")); 
app.use(bodyParser.urlencoded({ extended: false })); 
app.set('views', join(__dirname, 'views'));
app.set('view engine', 'ejs'); 

// กำหนดเส้นทางหลัก
app.get("/", (req, res) => {
    res.render(indexPath); 
});

//ดูข้อมูลใน blog ทั้งหมดได้ 
app.get("/home", (req, res) => {
  res.render(homePath, {blogList:blogList}); 
});

// Start the server
app.listen(port, () => {
  console.log(`Listening on port ${port}`);
});

//  เก็บตัวแปร id ของ blog ที่ใช้ฟังก์สุ่มขึ้นมา
let blogList = []; //ใช้ array

// Function to generate random ID
function generateID() { //เป็นฟังก์ชั่นสุ่ม id ของ blog ขึ้นมา
  return Math.floor(Math.random() * 10000);
}

//post blog สร้าง blog ขึ้นมา
app.post("/home", (req, res) => { 
  const blogTitle = req.body.blogTitle; //กำหนดหรือสร้างตัวแปร
  const blogDescription = req.body.blogDes;
  blogList.push({  // เอาข้อมูลที่เราพิมใส่เข้าไปใน array
    id: generateID(), // สร้าง ID ใหม่
    title: blogTitle, // ชื่อบล็อก
    description: blogDescription,  // คำอธิบายบล็อก
  });
  res.render(homePath, { //เป็นการส่งข้อมูลไฟล์ ejs homepath 
    blogList: blogList, 
  });
});

// Render blog details page
app.get("/blogDetails/:id", (req, res) => { //เรียกข้อมูล blog เฉพาะ id ที่เราคลิกเลือก
  const blogId = req.params.id; //ดึงค่า  blogIdid ที่ระบุใน URL จากพารามิเตอร์ req.params.
  const blogDetails = blogList.find((blog) => blog.id === parseInt(blogId));
  res.render(blogDetailsPath, {
    blogDetails: blogDetails,
  });
});



//ฟังก์ชั่น ลบข้อมูลใน blog
app.post("/delete/:id", (req, res) => { // /delete/:id ใน URL ใช้เพื่อระบุบล็อกโพสต์ที่ต้องการลบ.
  const blogId = req.params.id; //ดึงค่า blogId ซึ่งเป็นค่า id ของบล็อกโพสต์ที่เราต้องการลบ.
  blogList = blogList.filter((blog) => blog.id !== parseInt(blogId));
  res.send( //ส่งคำ
    '<script>alert("Blog deleted successfully"); window.location="/home";</script>'
  );
  res.redirect("/home"); //เปลี่ยนหน้าที่แสดงผล 
});


//ฟังก์ชั่นแก้ไขข้อมูลใน blog
app.get("/edit/:id", (req, res) => {  //เรียกข้อมูลแก้ไข blog เฉพาะ id ที่เราคลิกเลือก
  const blogId = req.params.id; //นี่คือ id ของบล็อกโพสต์ที่ต้องการแก้ไข.
  const blogDetails = blogList.find((blog) => blog.id === parseInt(blogId));

  if (!blogDetails) { //ถ้าไม่มี blog จะขึ้นคำเตือน
    return res.send("<h1> Blog not found </h1>");
  }

  res.render("blogEdit", { //ส่งไปที่ไฟล์ blog 
    blogDetails: blogDetails,
  });
});

app.post("/edit/:id", (req, res) => { //อัพเดทตาม id ของ blog ที่เลือกใช้เพื่อระบุบล็อกโพสต์ที่ต้องการอัพเดท.
  const blogId = req.params.id;//id ของบล็อกโพสต์ที่ต้องการอัพเดท.
  const editBlogIndex = blogList.findIndex((blog) => blog.id === parseInt(blogId));

  if (editBlogIndex === -1) {
    return res.send("<h1> Blog not found </h1>");
  }

  const updatedTitle = req.body.blogTitle; 
  const updatedDescription = req.body.blogDes;

  blogList[editBlogIndex].title = updatedTitle; 
  blogList[editBlogIndex].description = updatedDescription;

  res.redirect("/home"); //เปลี่ยนเส้นทางไปที่ /home หลังจากการอัพเดทเสร็จสิ้น.
});




  

