import { prisma } from "./lib/prisma";

async function run() {
    
//   const createUser = await prisma.user.create({
//     data : {
//         name: "Sadikul",
//         email: "sadiku353@gmail.com"
        
//     }
//   })
//              console.log(createUser);


//    const createPost = await prisma.post.create({
//     data:{
//         title:"Stranger things",
//         content:"Season 5",
//         authorId:2
//     }
//    })
//  console.log(createPost);


// const createProfile = await prisma.profile.create({
//     data:{
//         bio:"Actor",
//         userId:2
//     }
// })
//    console.log(createProfile);


// const getUsers = await prisma.user.findMany({
//     include :{
//         posts:true,
//         profile:true
//     }
// })
// console.log(getUsers);
// console.dir(getUsers, {depth:Infinity});



// const updateProfile = await prisma.profile.update({
//     where:{
//         userId:2
//     },
//     data:{
//         bio : "actor and singer and developer",


//     }
// })
//  console.log(updateProfile);


// const deleteUser = await prisma.user.delete({
//     where:{
//         id:1
//     }
// })

const upsertuser = await prisma.user.upsert({
    where :{
        email:"jony@gmail.com"
    },
    update:{
        name:"jonny update",
    },
    create:{
        name:"jont create",
        email:"jony@gmail.com"
    }
})
console.log(upsertuser);

}

run()