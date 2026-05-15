const cl = console.log;
const stuForm = document.getElementById('stuForm');
const stuContainer = document.getElementById('stuContainer');
const fnameControler = document.getElementById('fname');
const lnameControler = document.getElementById('lname');
const emailControler = document.getElementById('email');
const contactControler = document.getElementById('contact');
const addStuBtn  = document.getElementById('addStuBtn');
const updateStuBtn = document.getElementById('updateStuBtn');

let stuArr = [{
  fname:'neeraj',
  lname:'yernale',
  email:'abc@gmail.com',
  contact:'7709802138',
  stuId:'1'
},
{
  fname:'neeraj',
  lname:'yernale',
  email:'abc@gmail.com',
  contact:'9609802138',
  stuId:'2'
},
{
  fname:'neeraj',
  lname:'yernale',
  email:'abc@gmail.com',
  contact:'9509802138',
  stuId:'3'
}];
if(localStorage.getItem('stuArr')){
  stuArr=JSON.parse(localStorage.getItem('stuArr'))
}else{
  localStorage.setItem('stuArr',JSON.stringify(stuArr))
}
// read 
 function createArr(arr){
  let result='';

  arr.forEach((stu,i)=>{

    result += `
    <tr id="${stu.stuId}">
      <td>${i+1}</td>
      <td>${stu.fname} ${stu.lname}</td>
      <td>${stu.email}</td>
      <td>${stu.contact}</td>

      <td>
        <i onClick="onStuEdit(this)"
           class="fa-solid fa-pen-to-square fa-2x text-primary"
           role="button"></i>
      </td>

      <td>
        <i onClick="onStuRemove(this)"
           class="fa-solid fa-trash fa-2x text-danger"
           role="button"></i>
      </td>

    </tr>`;
  });

  stuContainer.innerHTML = result;
}

createArr(stuArr);
//  create 
function onStuCreate(eve){
  eve.preventDefault();
  let new_obj={
    fname:fnameControler.value,
    lname:lnameControler.value,
    email:emailControler.value,
    contact:contactControler.value,
    stuId:Date.now().toString()
  };
  stuArr.push(new_obj);
  localStorage.setItem('stuArr',JSON.stringify(stuArr));
  let tr= document.createElement('tr');
  tr.id = new_obj.stuId;
  tr.innerHTML=` <td>${stuArr.length}</td>
    <td>${new_obj.fname} ${new_obj.lname}</td>
    <td>${new_obj.email}</td>
    <td>${new_obj.contact}</td>
    <td> <i onClick ="onStuEdit(this)" class="fa-solid fa-pen-to-square fa-2x text-primary" role="button">
</td>
    <td><i onClick="onStuRemove(this)" class="fa-solid fa-trash fa-2x text-danger" role="button"></i>
</td>`
stuContainer.append(tr);
stuForm.reset();
}

// remove 
function onStuRemove(eve){
  let remove_id = eve.closest('tr').id
  let getIndex = stuArr.findIndex(stu=>{
    return stu.stuId===remove_id;
  });
  stuArr.splice(getIndex,1);
  localStorage.setItem('stuArr',JSON.stringify(stuArr))
  eve.closest('tr').remove();
}
// edit 
function onStuEdit(eve){
  let edit_id = eve.closest('tr').id;
  localStorage.setItem('edit_id',edit_id)
  let edit_obj = stuArr.find(stu=>{
    return stu.stuId === edit_id;
  });
  fnameControler.value=edit_obj.fname;
  lnameControler.value = edit_obj.lname;
  contactControler.value = edit_obj.contact;
  emailControler.value = edit_obj.email
  addStuBtn.classList.add('d-none');
  updateStuBtn.classList.remove('d-none');


}
function onStuUpdate(eve){
  let update_id = localStorage.getItem('edit_id');
  let update_obj = {
    fname:fnameControler.value,
    lname:lnameControler.value,
    email:emailControler.value,
    contact:contactControler.value
  };
  let getIndex=stuArr.findIndex(stu=>{
    return stu.stuId=== update_id;
  })
  stuArr[getIndex]=update_obj;
  let tr = document.getElementById(update_id).children;
  tr[1].innerHTML=`${update_obj.fname}${update_obj.lname}`
  tr[2].innerHTML=`${update_obj.email}`
  tr[3].innerHTML=`${update_obj.contact}`
  stuForm.reset();
  addStuBtn.classList.remove('d-none');
  updateStuBtn.classList.add('d-none');

}
stuForm.addEventListener('submit', onStuCreate);
updateStuBtn.addEventListener('click',onStuUpdate);