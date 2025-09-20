const logs=[];
function log(level,message,data=null){
    const entry={
        level,
        message,
        data,
        timestamp:new Date().toISOString()
    };
    logs.push(entry);
}
const logger={
    info:(msg,data)=>log("INFO",msg,data),
    error:(msg,data)=>log("EROOR",msg,data),
    getLogs:()=>logs
};
module.exports=auth.middleware;