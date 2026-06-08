const cl = console.log;

function hrCall(){
    return new Promise((resolve, reject)=>{
        let success = Math.random() > .3;
        if(success){
            let res = "profile is shortlisted"
            resolve(res);
        }else{
            let err = "profile is not shortlisted"
            reject(err)
        }
    })
}

function firstRound(){
    return new Promise((resolve, reject)=>{
        let success = Math.random() > .3;
        if(success){
            let res1= "candidate selected for first Round"
            resolve(res1);
        }else{
            let err = "candidate not selected for first Round"
            reject(err)
        }
    })
}

function secondRound(){
    return new Promise((resolve, reject)=>{
        let success = Math.random() > .3;
        if(success){
            let res2 = "candidate selected for second Round"
            resolve(res2);
        }else{
            let err = "candidate not selected for second Round"
            reject(err)
        }
    })
}

function thirdRound(){
    return new Promise((resolve, reject)=>{
        let success = Math.random() > .3;
        if(success){
            let res3 = "candidate selected for third Round"
            resolve(res3);
        }else{
            let err = "candidate not selected for third Round"
            reject(err)
        }
    })
}

function finalRound(){
    return new Promise((resolve, reject)=>{
        let success = Math.random() > .3;
        if(success){
            let res4 = "candidate selected for final Round"
            resolve(res4);
        }else{
            let err = "candidate not selected for final Round"
            reject(err)
        }
    })
}

hrCall()
.then((res)=>{
    cl(res);
    return firstRound()
})
.then((res)=>{
    cl(res);
    return secondRound()
})
.then((res)=>{
    cl(res);
    return thirdRound()
})
.then((res)=>{
    cl(res);
    return finalRound()
})
.then((res)=>{
    cl(res);
    swal.fire({
        title : res,
        icon : 'success',
        timer : 3000
    })

})
.catch((err)=>{
    cl(err)
    swal.fire({
        title : err,
        icon : 'error',
        timer : 3000
    })
})
.finally(()=>{
    cl('process done')
})


