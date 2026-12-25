import assert from "node:assert/strict";
if (process.env.QA_NO_SMTP !== "1") throw Error("Use a local server with SMTP disabled");
const data={name:"Example",email:"limit@example.invalid",phone:"123456789",type:"Membership",subject:"Test",message:"Synthetic check"};
async function status(extra){
 const response=await fetch("http://127.0.0.1:45082/api/inquiry",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...data,...extra})});
 return response.status;
}
assert.equal(await status({website:"filled"}),400);
assert.equal(await status({message:"a".repeat(21000)}),413);
assert.equal(await status({phone:"1".repeat(16)}),400);
for(let i=0;i<5;i++)assert.equal(await status({}),503);
assert.equal(await status({}),429);
console.log("Trap, size, validation, delivery failure and throttling passed");
