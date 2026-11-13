const proxy = require("express-http-proxy")



const proxyWithHeader = (serviceUrl)=>{

     
        return proxy(serviceUrl,{
            proxyReqOptDecorator:(proxyReqOpts,srcReq)=>{

                // console.log("Proxy options:", proxyReqOpts);
                // console.log("Headers:", proxyReqOpts.headers);
                // console.log("User:", srcReq.user);



                if(srcReq.user){
                proxyReqOpts.headers["X-user-id"] = srcReq.user.userId;
                }
                // console.log(srcReq.user.userId)
                // console.log(srcReq.user)
                return proxyReqOpts;
            }
        });
     
}


module.exports = proxyWithHeader
