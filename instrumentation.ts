import type {Instrumentation} from "next";
export const onRequestError:Instrumentation.onRequestError=async ()=>{
 if(process.env.NEXT_RUNTIME==="nodejs"){
  const {alertOps}=await import("./app/ops");
  await alertOps("server_error");
 }
};
