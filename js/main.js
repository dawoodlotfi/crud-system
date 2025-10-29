var produate_name=document.getElementById('name');
var produate_price=document.getElementById('price');
var produate_image=document.getElementById('image');
var produate_select=document.getElementById('select');
var produate_comment=document.getElementById('describe');
var search_item=document.getElementById('search');
var btn_Updata=document.getElementById('btnUpdata')
var btnCreate=document.getElementById('btnCreate')
///////////////////////////
var my_index;



var all_item 
if(localStorage.getItem('all_item_containar') ===null){
 all_item=[]

}
else{
    all_item=JSON.parse(localStorage.getItem('all_item_containar'))
    display()
}
////////////////////create item

function create(){
  if(validion(produate_name)==true
  &&validion(produate_price)==true&&
  validion(produate_select)==true
){
  var item={
        name:produate_name.value,
        price:produate_price.value,
        image:`image/${produate_image.files[0]?.name}`,
        select:produate_select.value,
        comment:produate_comment.value,


    } 
   all_item.unshift(item);
   
   localStorage.setItem('all_item_containar',JSON.stringify(all_item))
   display();
  
  
}
  
    
}
//////////////////////// clear inputs
function clear_input(){
       produate_name.value=null;
       produate_price.value=null;
       produate_image.value=null;
        produate_select.value=null;
        produate_comment.value=null;

}
/////////////////// display data

function display(){
    cont='';
    for(var i=0;i<all_item.length;i++){
        cont+=` <div class="col-md-3 ">
        <div class="shadow-lg bg-primary">
         <img src="${all_item[i].image}" class="w-100 h-100" alt="">
         <p class="h3 ps-3">name : ${all_item[i].name}</p>
         <p class="h3 ps-3">price : ${all_item[i].price}</p>
         <p class="h3 ps-3">catagre :${all_item[i].select}</p>
          <button onclick="updata_get(${i})"  type="button" class="btn form-control-lg btn-outline-dark fs-4 my-2 bg-success ">uptade</button>
          <button onclick="delet_item(${i})" type="button" class="btn form-control-lg btn-outline-dangerbg-light bg-danger fs-4 my-3">delet</button>
        </div>
       
      </div>`
    }
    document.getElementById('show').innerHTML=cont;
}
///////////delet item/////////////
function delet_item(index){
    all_item.splice(index,1);
    localStorage.setItem('all_item_containar',JSON.stringify(all_item));
    display();



}

///////////search/////////////
function search_all_item(){
    var term=search_item.value;
    var cont='';

    for(var i=0;i<all_item.length;i++){
       if(all_item[i].name.toLowerCase().includes(term.toLowerCase())){


          cont+=` <div class="col-md-3 ">
        <div class="shadow-lg bg-primary">
         <img src="${all_item[i].image}" class="w-100 h-100" alt="">
         <p class="h3 ps-3">name : ${all_item[i].name.replace(term,`<span class='bg-light rounded-3'>${term}</span>`)}</p>
         <p class="h3 ps-3">price : ${all_item[i].price}</p>
         <p class="h3 ps-3">catagre :${all_item[i].select}</p>


          <button onclick="updata_get(${i})"  type="button" class="btn form-control-lg btn-outline-dark fs-4 my-2 bg-success ">uptade</button>
          <button onclick="delet_item(${i})" type="button" class="btn form-control-lg btn-outline-danger fs-4 my-3">delet</button>
        </div>
       
      </div>`

       }
    }
        
        document.getElementById('show').innerHTML=cont;

    
}
//////////updata item//////////////

function updata_get(index){

  produate_name.value=all_item[index].name;
  produate_price.value=all_item[index].price;
  produate_select.value=all_item[index].select;
  produate_comment.value=all_item[index].comment;

  my_index=index;
  btn_Updata.classList.remove("d-none")
  btnCreate.classList.add("d-none")
  
  
}
//////////////////////////
function updata_save(my_index){
   if(validion(produate_name)==true
  &&validion(produate_price)==true&&
  validion(produate_select)==true
){
  all_item[my_index].name=produate_name.value;
  all_item[my_index].price=produate_price.value;
  all_item[my_index].select=produate_select.value;
  all_item[my_index].comment=produate_comment.value;
  if(produate_image.files.value>0){
    all_item[my_index].image=`image/${produate_image.files[0].name}`


  }

  

    btn_Updata.classList.add("d-none")
    btnCreate.classList.remove("d-none")

   localStorage.setItem('all_item_containar',JSON.stringify(all_item));
   display();
}


}
////////test////
/*function valid_name(){
  
  var redex_name=/^[A-Z][a-z]{3,5}$/

  var alert=document.getElementById('ddd')



  if(redex_name.test(produate_name.value)==true){
    console.log('true');
    produate_name.classList.add('is-valid')
    produate_name.classList.remove('is-invalid')
    alert.classList.replace('d-block','d-none')

  }
  else{
   console.log('false')
    produate_name.classList.add('is-invalid')
    produate_name.classList.remove('is-valid')
     alert.classList.replace('d-none','d-block')
    
  }
}*/
function validion(element){
    
     element.id
     element.value
  var redex={
    name:/^[A-Z][a-z]{3,7}$/,
    price:/^[1-9][0-9]{3,5}/,
    select:/(tv|mobile|tablat|laptop)/,
    describe:/[a-z]{7}/,
  }
  if(redex[element.id].test(element.value)==true){
    element.classList.add('is-valid')
   element.classList.remove('is-invalid')
    element.nextElementSibling.classList.replace('d-block','d-none')
  
   return true;

  }
  else{
   element.classList.add('is-invalid')
   element.classList.remove('is-valid')
    element.nextElementSibling.classList.replace('d-none','d-block')
   return false

  }
}