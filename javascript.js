let API_ORDER = 'https://dummyjson.com/carts';
let API_USER = "https://dummyjson.com/users";
let tableBody = document.getElementById('tableBody');
let opti_pen = document.getElementById('opti-pen');
let opti_com = document.getElementById('opti-com');
let opti_can = document.getElementById('opti-can');
let statuse = document.getElementById('statuse');
let opti = document.getElementById('Cancel');
let opti2 = document.getElementById('complet');
let serch = document.getElementById('cd');
let boxpages = document.getElementById('box-pages');
let preev = document.getElementById('prev');

let order_statu = {
  PENDING:'pending',
  COMPLET: 'complet',
  CANCEL:'cancel',
}

let detail = {
  user: [],
  order:[],
  custemer:[],
  currentPage:1,
  pagesize:5,
}
// API
async function install(){

  loading.style.display = 'flex';
  tableBody.innerHTML = '';
  const savedCustomers = localStorage.getItem('usersloc');

  if(savedCustomers != null){
    detail.custemer = JSON.parse(savedCustomers);
    loading.style.display = 'none';
    renderTable();
    return;
  }
  const res_user = await fetch(API_USER);
  const data_user = await res_user.json();

  const res_order = await fetch(API_ORDER);
  const data_order = await res_order.json();
  
  
  detail.user = data_user.users;
  detail.order = data_order.carts;
  
  buldecustmer()
  savloacl()
  showPage()
  renderTable()
  renderPagination()
  loading.style.display = 'none';
}
// buldecustmer
function buldecustmer(){

for(let i = 0; i < detail.user.length;i++){
  let orderuser = []
for(let N = 0; N < detail.order.length;N++){
  if( detail.order[N].userId === detail.user[i].id ){
    orderuser.push(detail.order[N])
   
    
  }
}
detail.custemer.push({
  name:detail.user[i].firstName,
  order:orderuser,
  email:detail.user[i].email,
  id:detail.user[i].id,
  total:detail.order[i].total,
  status:order_statu.PENDING,
  
})

}

}
// RenderTable
function renderTable(){
  
  let tbody = ''
  let start = (detail.currentPage - 1)*detail.pagesize;
  let end = start + detail.pagesize;
  for(let i = start; i < end && i < detail.custemer.length;i++){
    let c = detail.custemer[i];
    tbody += `
    <tr>
    <td>${c.id}</td>
    <td>${c.name}</td>
    <td>${c.email}</td>
    <td>${c.total}</td>
    <td>${c.status}</td>
    <td><button id="Action" onclick="comp(${i})">complet</button></td>
    <td><button id="Action" onclick="pend(${i})">cancel</button></td>
    </tr>
    `
 
  }
  tableBody.innerHTML = tbody
  
}
// button Complet
function comp(i){

  if(detail.custemer[i].status == 'pending' ||detail.custemer[i].status ==  'cancel'){
    
    detail.custemer[i].status = order_statu.COMPLET;
    savloacl()
    console.log(detail.custemer[i])
   
    renderTable()
}
}
// button Cancel
function pend(i){

  if(detail.custemer[i].status == 'complet' || detail.custemer[i].status == 'pending'){
    
    detail.custemer[i].status = order_statu.CANCEL
    savloacl()
    console.log(detail.custemer[i].status)
    renderTable()
}
}
// Savlocal Stor Age
function savloacl(){
 localStorage.setItem('usersloc',JSON.stringify(detail.custemer))
}
// Search
function ssearch(){
  
  
  let tbody = ''
  let start = (detail.currentPage - 1)*detail.pagesize;
  let end = start + detail.pagesize;
  
    
      if(serch.value != ''){
        for(let i = start; i < detail.custemer.length;i++){
          let c = detail.custemer[i];
        if(c.name.toLowerCase().includes(serch.value.toLowerCase())){
          tbody += `
        <tr>
        <td>${c.id}</td>
        <td>${c.name}</td>
        <td>${c.email}</td>
        <td>${c.total}</td>
        <td>${c.status}</td>
        <td><button id="Action" onclick="comp(${i})">complet</button></td>
        <td><button id="Action" onclick="pend(${i})">cancel</button></td>
        </tr>
        `
        
        console.log(' ' + end + ' ' + start + ' ' + c.name)
        }
      }}else if (serch.value == ''){
        for(let i = start;i < end && i < detail.custemer.length;i++){
          let c = detail.custemer[i];
          tbody += `
          <tr>
          <td>${c.id}</td>
          <td>${c.name}</td>
          <td>${c.email}</td>
          <td>${c.total}</td>
          <td>${c.status}</td>
          <td><button id="Action" onclick="comp(${i})">complet</button></td>
          <td><button id="Action" onclick="pend(${i})">cancel</button></td>
          </tr>
          `
        }
      }
    
    
  
  tableBody.innerHTML = tbody
  
}
// Render Pagination
function renderPagination() {
 if(detail.pagesize > 0){
  console.log('done')
 }
}
// Number Pages
function showPage(){

  let p = ''
  let start = (detail.currentPage - 1)*detail.pagesize;
  let end = start + detail.pagesize;
  for(let i = start;i < end && i < detail.custemer.length;i++){
    
    p +=`
    <span>${i+1}</span>
    `
  }
  boxpages.innerHTML += p;
  
}
// Next
let valueds = 5
function d(){
  if(valueds != 30){
    let tbody = ''
  let start = (detail.currentPage - 1)*detail.pagesize;
  let end = start + detail.pagesize;
  
  valueds += 5
    start += valueds - 5
    end += valueds - 5
    
  
  for(let i = start; i < end && i < detail.custemer.length;i++){
    let c = detail.custemer[i];
    tbody += `
    <tr>
    <td>${c.id}</td>
    <td>${c.name}</td>
    <td>${c.email}</td>
    <td>${c.total}</td>
    <td>${c.status}</td>
    <td><button id="Action" onclick="comp(${i})">complet</button></td>
    <td><button id="Action" onclick="pend(${i})">cancel</button></td>
    </tr>
    `
    tableBody.innerHTML = tbody
    console.log(`${start} ${end}  ${valueds}`)
  }
  }else{

    valueds = 0
    console.log(` ${valueds}`)
    let tbody = ''
    let start = (detail.currentPage - 1)*detail.pagesize;
    let end = start + detail.pagesize;
    
    valueds += 5
      start += valueds - 5
      end += valueds - 5
      
    
    for(let i = start; i < end && i < detail.custemer.length;i++){
      let c = detail.custemer[i];
      tbody += `
      <tr>
      <td>${c.id}</td>
      <td>${c.name}</td>
      <td>${c.email}</td>
      <td>${c.total}</td>
      <td>${c.status}</td>
      <td><button id="Action" onclick="comp(${i})">complet</button></td>
      <td><button id="Action" onclick="pend(${i})">cancel</button></td>
      </tr>
      `
      tableBody.innerHTML = tbody
      console.log(`${start} ${end}  ${valueds}`)
    }
  }
  
 

}
// prev
function prev(){
  if(valueds != 5){
   
    let tbody = '';
    let start = (detail.currentPage - 1)*detail.pagesize;
    let end = start + detail.pagesize;
    
    valueds -= 5
      start += valueds - 5
      end += valueds - 5

      for(let i = start; i < end && i < detail.custemer.length;i++){
        let c = detail.custemer[i];
        tbody += `
        <tr>
        <td>${c.id}</td>
        <td>${c.name}</td>
        <td>${c.email}</td>
        <td>${c.total}</td>
        <td>${c.status}</td>
        <td><button id="Action" onclick="comp(${i})">complet</button></td>
        <td><button id="Action" onclick="pend(${i})">cancel</button></td>
        </tr>
        `
        tableBody.innerHTML = tbody
      console.log(`${start} ${end}  ${valueds}`)
   

 
      }
   
  }else{
    valueds = 35
    console.log(` ${valueds}`)
    let tbody = ''
    let start = (detail.currentPage - 1)*detail.pagesize;
    let end = start + detail.pagesize;
    
    valueds += 5
      start += valueds - 5
      end += valueds - 5
      
    
    for(let i = start; i < end && i < detail.custemer.length;i++){
      let c = detail.custemer[i];
      tbody += `
      <tr>
      <td>${c.id}</td>
      <td>${c.name}</td>
      <td>${c.email}</td>
      <td>${c.total}</td>
      <td>${c.status}</td>
      <td><button id="Action" onclick="comp(${i})">complet</button></td>
      <td><button id="Action" onclick="pend(${i})">cancel</button></td>
      </tr>
      `
      tableBody.innerHTML = tbody
      console.log(`${start} ${end}  ${valueds}`)
    }
  }
  
}


install()
showPage()

preev.onclick = prev

serch.onkeyup = ssearch

































// const ORDER_STATUS = {
//     PENDING: "pending",
//     COMPLETED: "completed",
//     CANCELED: "canceled"
//   };
// let stat = {
//     users : [],
//     order : [],
//     custmer:[],
//     filtercustmer:[],
//     currntpage: 1,
//     pageSiz : 5,
// }

// function statords(){

   
// }

// async function ini(){
//     const resORDER = await fetch(API_ORDER)
//     const dataORDER = await resORDER.json()

//     const resUSER = await fetch(API_USER)
//     const dataUSER = await resUSER.json()

//     stat.order = dataORDER.carts;
//     stat.users = dataUSER.users;
   
//     buldecustmer()
//     get()
    
// }


// ini()

// function buldecustmer(){
//     for(let i = 0; i < stat.users.length;i++){
//         let orederuser = []
  
//         for(let N = 0; N < stat.order.length;N++){
//           if(stat.order[N].userId === stat.users[N].id){
            
//               orederuser.push(stat.order[N])
//             }
//         }
        
//         stat.custmer.push(  {
//             id: stat.users[i].id,
//             name: stat.users[i].firstName,
//             order:stat.order[i],
//             total: stat.order[i].total,
//             email: stat.users[i].email,
//             stat:ORDER_STATUS.CANCELED,
//         })
       
        
      
//       }
      
// }

// function updateOrderStatus(order, newStatus) {
//     if (order.stat === ORDER_STATUS.CANCELED) return;
//     if (order.stat === ORDER_STATUS.COMPLETED) return;
  
//     order.stat = newStatus;
//     console.log(order)
//   }
  



// get()
// function get(){
//     tbody = ''
    
//     let start = (stat.currntpage - 1)*stat.pageSiz;
//     let end = start + stat.pageSiz;
//     for(let i = start; i < end && i < stat.custmer.length; i++){
//         const c = stat.custmer[i]
//         tbody +=`
//         <tr>
//         <td>${c.id}</td>
//         <td>${c.name}</td>
//         <td>${c.email}</td>
//         <td>${c.total}</td>
//         <td>${c.stat}</td>
//       </tr>
//         `

//     }


//     tableBody.innerHTML +=tbody
// }

