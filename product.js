document.getElementById(`menu`).addEventListener("click",function(){
    document.getElementById(`bar`).style.right=0;
});
document.getElementById(`x`).addEventListener("click",function(){
    document.getElementById(`bar`).style.right="-50%";
})
var container=document.getElementById(`con`);
document.getElementById(`in`).addEventListener("keyup",function(){
    var input=document.getElementById(`in`).value.toLowerCase();
    var h1list=container.querySelectorAll(`h1`);
    for(i=0;i<h1list.length;i++){
        if(h1list[i].textContent.toLowerCase().indexOf(input)<0){
            h1list[i].parentElement.style.display="none";
        }
        else{
            h1list[i].parentElement.style.display="block";
        }
    }

})