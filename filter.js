function fun(ele){
  if(ele%2!=0) return  true;
  else return false;
}
let arr=[1,3,2,4,6,7,9,8];
console.log(arr);

let brr=arr.filter(fun);
console.log(brr);


arr=arr.filter(ele=>(ele<4 ));
console.log(arr);