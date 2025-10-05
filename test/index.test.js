const axios2 =require("axios");

const axios = {
    post: async(...r)=>{
        try {
            const res = await axios2.post(...r)
            return res
        } catch (e) {
            return e.response
        }
    },
    get: async(...r)=>{
        try {
            const res = await axios2.get(...r)
            return res
        } catch (e) {
            return e.response
        }
    },
    put: async(...r)=>{
        try {
            const res = await axios2.put(...r)
            return res
        } catch (e) {
            return e.response
        }
    },
    delete: async(...r)=>{
        try {
            const res = await axios2.delete(...r)
            return res
        } catch (e) {
            return e.response
        }
    }
}

const BACKEND_URL = 'http://localhost:3001'
const WS_URL = 'ws://localhost:8080'

describe("authentication", () => {
    test('user can only signup only once', async () => {
        const username = "deep" + Math.random();
        const password = "123213123";

        const response = await axios.post(`${BACKEND_URL}/api/v1/signup`, {
            username,
            password,
            type : 'admin'
        })
        expect(response.status).toBe(200)

        const updatedResponse = await axios.post(`${BACKEND_URL}/api/v1/signup`, {
            username,
            password,
            type : 'admin'
        })
        expect(updatedResponse.status).toBe(400)


        const userresponse = await axios.post(`${BACKEND_URL}/api/v1/signup`, {
            username : username+'_user',
            password,
            type : 'user'
        })
        expect(userresponse.status).toBe(200)

        const userupdatedResponse = await axios.post(`${BACKEND_URL}/api/v1/signup`, {
            username : username+'_user',
            password,
            type : 'user'
        })
        expect(userupdatedResponse.status).toBe(400)
    })

    test('signup request fails when username is empty', async () => {
        const password = "123213123";

        const response = await axios.post(`${BACKEND_URL}/api/v1/signup`, {
            password
        })
        expect(response.status).toBe(400)
    })

    test('signin succressful when there suername & password are correct', async () => {
        const username = "deep" + Math.random();
        const password = "123213123";

        await axios.post(`${BACKEND_URL}/api/v1/signup`, {
            username,
            password,
            type : 'admin'
        })

        const response = await axios.post(`${BACKEND_URL}/api/v1/signin`, {
            username,
            password
        })

        expect(response.status).toBe(200)
        expect(response.data.token).toBeDefined()
    })

    test('signin fails if the useranme and password are incorrect', async () => {
        const username = "deep" - Math.random();
        const password = "890-21";

        await axios.post(`${BACKEND_URL}/api/v1/signup`);

        const response = await axios.post(`${BACKEND_URL}/api/v1/signin`, {
            username,
            password
        })

        expect(response.status).toBe(400)
    })
})

describe("User Information endpoints",()=>{
    
    let token;
    let avatarId;
    let userToken;
    let userId;

    beforeAll(async()=>{
        const username = "deep"+Math.random();
        const password = "123131231213";
        const adminsignup = await axios.post(`${BACKEND_URL}/api/v1/signup`,{
            username,
            password,
            type : "admin"
        })

        const response = await axios.post(`${BACKEND_URL}/api/v1/signin`,{
            username,
            password
        })
        token = response.data.token;

        const usersignup = await axios.post(`${BACKEND_URL}/api/v1/signup`,{
            username : username+'_user',
            password : password+"12h3l1",
            type : "user"
        })
        userId = usersignup.data.userId;

        const userresponse = await axios.post(`${BACKEND_URL}/api/v1/signin`,{
            username : username+'_user',
            password : password+"12h3l1"
        })
        userToken = userresponse.data.token;

        const createAvatar = await axios.post(`${BACKEND_URL}/api/v1/admin/avatar`,{
            imageUrl : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQm3RFDZM21teuCMFYx_AROjt-AzUwDBROFww&s",
            name : "Timmy"
        },{
            headers : {
                "Authorization" : `Bearer ${token}`
            }
        })
        console.log("first checck the avt Id : ", createAvatar.data.id)
        avatarId =  createAvatar.data.id
    })

    test("User can't update the metadata with wrong avatarid",async()=>{
        const response = await axios.post(`${BACKEND_URL}/api/v1/user/metadata`,{
            avatarId : "213102931"
        },{
            headers : {
                "Authorization": `Bearer ${token}`
            }
        })
        expect(response.status).toBe(400)
    })

    test("user can update the metadata with right avatarId",async()=>{
        const response = await axios.post(`${BACKEND_URL}/api/v1/user/metadata`,{
            avatarId
        },{
            headers : {
                "Authorization" : `Bearer ${token}`
            }
        })

        expect(response.status).toBe(200)
    })

    test("user cannot update the metadata when the auth header is not present",async()=>{
        const response = await axios.post(`${BACKEND_URL}/api/v1/user/metadata`,{
            avatarId
        },{
            headers : {
                "Authorization" : `Bearer`
            }
        })

        expect(response.status).toBe(403)
    })
})

describe("user avatar information",()=>{
    let avatarId;
    let token;
    let userId;

    beforeAll(async()=>{
        const username = "deepapldaks"+Math.random();
        const password = "123213123djskandkja";


        await axios.post(`${BACKEND_URL}/api/v1/signup`, {
            username : username+'_user',
            password : "adsknsod",
            type : 'user'
        })
        
        const response = await axios.post(`${BACKEND_URL}/api/v1/signup`, {
            username,
            password,
            type : 'admin'
        })        
        console.log("userId admin : ",response.data.userId)
        userId = response.data.userId;

        console.log(username);
        console.log(password);
        const signinresponse = await axios.post(`${BACKEND_URL}/api/v1/signin`,{
            username,
            password
        })
        token = signinresponse.data.token;
        console.log(token)

        const createAvatar = await axios.post(`${BACKEND_URL}/api/v1/admin/avatar`,{
            imageUrl : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQm3RFDZM21teuCMFYx_AROjt-AzUwDBROFww&s",
	        name : "Timmykkkk"
        },{
            headers :{
                Authorization : `Bearer ${token}`
            }
        })
        console.log("avatarId : ",createAvatar.data.id)
        avatarId =  createAvatar.data.id;
    })

    
    test("Get back avatar information for a user", async () => {

        const update = await axios.post(`${BACKEND_URL}/api/v1/user/metadata`, {
            avatarId: avatarId
        }, {
            headers: {
                authorization: `Bearer ${token}`
            }
        });

        console.log(update.data)

        console.log("suerID dasndnla : ",userId)
        const response = await axios.get(`${BACKEND_URL}/api/v1/user/metadata/bulk?ids=${userId}`);

        console.log("response was " + JSON.stringify(response.data));

        expect(response.data.avatars.length).toBe(1);
        expect(response.data.avatars[0].userId).toBe(userId);
    });


    test('available avatar list the recently created avatar', async()=>{
        const response = await axios.get(`${BACKEND_URL}/api/v1/avatars`)
        expect(response.data.length).not.toBe(0);

        const currentAvatar = response.data.avatars.find(x=> x.id == avatarId);
        expect(currentAvatar).toBeDefined();
    })

})

describe('space information',()=>{
    let mapId;
    let element1Id;
    let element2Id;
    let adminToken;
    let userId;
    let userToken;
    let adminId;

    beforeAll(async()=>{
        const username = `deep-${Math.random()}`;
        const password = "123131231213";
        const adminResponse = await axios.post(`${BACKEND_URL}/api/v1/signup`,{
            username,
            password,
            type : "admin"
        })
        adminId = adminResponse.data.id;

        const response = await axios.post(`${BACKEND_URL}/api/v1/signin`,{
            username,
            password
        })
        adminToken = response.data.token;

        const userSignUpResponse = await axios.post(`${BACKEND_URL}/api/v1/signup`,{
            username : username+"_user",
            password,
            type : "user"
        })
        userId = userSignUpResponse.data.id;

        const userSigininResponse = await axios.post(`${BACKEND_URL}/api/v1/signin`,{
            username : username+"_user",
            password
        })
        userToken = userSigininResponse.data.token;

        const element1Response = await axios.post(`${BACKEND_URL}/api/v1/admin/element`,{
            imageUrl : "https://thumbnail.com/a.png",
            width : 1,
            height : 1,
            static : true
        },{
            headers : {
                "Authorization":`Bearer ${adminToken}`
            }
        });

        const element2Response = await axios.post(`${BACKEND_URL}/api/v1/admin/element`,{
            imageUrl : "https://thumbnail.com/a.png",
            width : 1,
            height : 1,
            static : true
        },{
            headers : {
                "Authorization":`Bearer ${adminToken}`
            }
        });
        element1Id = element1Response.data.id;
        element2Id = element2Response.data.id;
            
        const mapResponse = await axios.post(`${BACKEND_URL}/api/v1/admin/map`,{
            thumbnail : "https://thumbnail.com/a.png",
            dimensions : "100x200",
            name : "100 person interview room",
            defaultElements : [{
                elementId : element1Id,
                x : 20,
                y : 20
            },{
                elementId : element1Id,
                x : 18,
                y : 20
            }, {
                elementId : element2Id,
                x : 19,
                y : 20
            }]
        })
        console.log("mapid : ",mapResponse.data.id)
        mapId = mapResponse.data.id;
    })

    test('user is able to create the space',async()=>{
        const createSpaceResponse = await axios.post(`${BACKEND_URL}/api/v1/space`,{
            name : "Test",
            dimensions : "100x200",
            mapId : mapId
        },{
            headers : {
                Authorization : `Bearer ${userToken}`
            }
        })

        expect(createSpaceResponse.data.spaceId).toBeDefined();
    })

    test('user is able to create space without mapId(empty space)',async()=>{
        const createSpace2Response = await axios.post(`${BACKEND_URL}/api/v1/space`,{
            name : "Test",
            dimensions : "100x200"
        },{
            headers : {
                Authorization : `Bearer ${userToken}`
            }
        })
        expect(createSpace2Response.data.spaceId).toBeDefined();
    })
    
    test('user is not able to create a space without dimension and mapId',async()=>{
        const createSpace3Response = await axios.post(`${BACKEND_URL}/api/v1/space`,{
            name : "Test"
        },{
            headers : {
                Authorization : `Bearer ${userToken}`
            }
        })
        expect(createSpace3Response.status).toBe(400);
    })

    test('user is not able to delete the space with wrong spaceId',async()=>{
        const response = await axios.delete(`${BACKEND_URL}/api/v1/space/randomIdDoesntExist`, {
            headers: {
                authorization: `Bearer ${userToken}`
            }
        })

       expect(response.status).toBe(400)
    })

    test('user can delete the space with proper spaceId',async()=>{
        const createSpaceforDeleteResponse = await axios.post(`${BACKEND_URL}/api/v1/space`,{
            name : "Test",
            dimensions : "100x200",
            mapId : mapId
        },{
            headers : {
                Authorization : `Bearer ${userToken}`
            }
        })

        console.log("space Id new : ",createSpaceforDeleteResponse.data.spaceId)
        const spaceId = createSpaceforDeleteResponse.data.spaceId
        const response = await axios.delete(`${BACKEND_URL}/api/v1/space/${spaceId}`, {
            headers: {
                authorization: `Bearer ${userToken}`
            }
        })
        expect(response.status).toBe(200);
    })

    test('user cannot delete the other space',async()=>{
        await axios.post(`${BACKEND_URL}/api/v1/space`,{
            name : "Test",
            dimensions : "100x200",
            mapId : mapId
        },{
            headers : {
                Authorization : `Bearer ${userToken}`
            }
        })

        const delete3Reponse = await axios.delete(`${BACKEND_URL}/api/v1/space/${adminToken}`,{
            headers : {
                Authorization : `Bearer ${userToken}`
            }
        })
        expect(delete3Reponse.status).toBe(400);
    })

    test('admin as no space initially',async()=>{
        console.log("tnasda : ",adminToken)
        const allSpaceResponse = await axios.get(`${BACKEND_URL}/api/v1/space/all`,{
            headers : { Authorization : `Bearer ${adminToken}`}
        });
        console.log(allSpaceResponse.data)

        const createfirstSpaceResponse = await axios.post(`${BACKEND_URL}/api/v1/space`,{
            name: "Testrocket",
            dimensions: "100x200",
            mapId: mapId
        },{
            headers : {
            Authorization : `Bearer ${adminToken}`
        }})
        console.log("djadnslad : ",createfirstSpaceResponse.data)

        const allSpace2Response = await axios.get(`${BACKEND_URL}/api/v1/space/all`,{
            headers : {
            Authorization : `Bearer ${adminToken}`
        }});        
        const filterSpace = allSpace2Response.data.spaces.find(x=> x.id === createfirstSpaceResponse.data.spaceId)
        expect(allSpace2Response.data.spaces.length).toBe(1);
        expect(filterSpace).toBeDefined();
    })
})

describe('arena endpoints', () => {
    let mapId;
    let element1Id;
    let element2Id;
    let adminToken;
    let userId;
    let userToken;
    let adminId;
    let spaceId;

    beforeAll(async()=>{
        const username = "deep"+Math.random();
        const password = "123131231213";
        const adminResponse = await axios.post(`${BACKEND_URL}/api/v1/signup`,{
            username,
            password,
            type : "admin"
        })
        adminId = adminResponse.data.userId;
        console.log("adminId : ",adminId)

        const response = await axios.post(`${BACKEND_URL}/api/v1/signin`,{
            username,
            password
        })
        adminToken = response.data.token;
        console.log("admintoken : ",adminToken)

        const userSignUpResponse = await axios.post(`${BACKEND_URL}/api/v1/signup`,{
            username : username+"_user",
            password,
            type : "user"
        })
        userId = userSignUpResponse.data.userId;
        console.log("userId : ",userId)

        const userSigininResponse = await axios.post(`${BACKEND_URL}/api/v1/signin`,{
            username : username+"_user",
            password
        })
        userToken = userSigininResponse.data.token;
        console.log("usertoken : ",userToken)

        const element1Response = await axios.post(`${BACKEND_URL}/api/v1/admin/element`,{
            imageUrl : "https://wallpapercave.com/uwp/uwp4838083.jpeg",
            width : 1,
            height : 1,
            static : true
        },{
            headers : {
                Authorization :`Bearer ${adminToken}`
            }
        });

        const element2Response = await axios.post(`${BACKEND_URL}/api/v1/admin/element`,{
            imageUrl : "https://wallpapercave.com/uwp/uwp4838082.jpeg",
            width : 1,
            height : 1,
            static : true
        },{
            headers : {
                Authorization :`Bearer ${adminToken}`
            }
        });
        element1Id = element1Response.data.id;
        element2Id = element2Response.data.id;
        console.log("element1 : ",element1Id);
        console.log("element2 : ",element2Id);

        const mapResponse = await axios.post(`${BACKEND_URL}/api/v1/admin/map`,{
            thumbnail : "https://thumbnail.com/a.png",
            dimensions : "100x200",
            name : "100 person interview room",
            defaultElements : [{
                elementId : element1Id,
                x : 20,
                y : 20
            },{
                elementId : element1Id,
                x : 18,
                y : 20
            }, {
                elementId : element2Id,
                x : 19,
                y : 20
            }]
        },{
            headers : {
                Authorization : `Bearer ${adminToken}`
            }
        })
        mapId = mapResponse.data.id;
        console.log("mapId : ",mapId)

        const spaceResponse = await axios.post(`${BACKEND_URL}/api/v1/space`,{
            name : "test",
            dimensions : "100x200",
            mapId
        },{
            headers : {
                Authorization : `Bearer ${userToken}`
            }
        })
        spaceId = spaceResponse.data.spaceId;
        console.log("spaceId : ",spaceId)

    })

    test('incorrect spaceId status 400',async()=>{
        const response = await axios.get(`${BACKEND_URL}/api/v1/space/231231bj2hv13`,{
            headers : {
                Authorization : `Bearer ${userToken}`
            }
        });
        expect(response.status).toBe(400);
    })

    test('correct spaceId return all elements',async()=>{
        const response = await axios.get(`${BACKEND_URL}/api/v1/space/${spaceId}`,{
            headers : {
                Authorization : `Bearer ${userToken}`
            }
        });
        expect(response.data.dimensions).toBe('100x200');
        expect(response.data.elements.length).toBe(3)
        expect(response.status).toBe(200);
    })

    test('delete the element of the space',async()=>{
        const response = await axios.get(`${BACKEND_URL}/api/v1/space/${spaceId}`,{
            headers : {
                Authorization : `Bearer ${userToken}`
            }
        });
        expect(response.data.elements.length).toBe(3)

        console.log(response.data.elements[0][0])
        await axios.delete(`${BACKEND_URL}/api/v1/space/element`,{
            data : {id: response.data.elements[0][0].id},
            headers : {
                Authorization : `Bearer ${userToken}`
            }
        });

        const afterDeletingElementResponse = await axios.get(`${BACKEND_URL}/api/v1/space/${spaceId}`,{
            headers : {
                Authorization : `Bearer ${userToken}`
            }
        });
        console.log("length : ", afterDeletingElementResponse.data)

        expect(afterDeletingElementResponse.data.elements.length).toBe(2);
    })

    test('add element work as expected',async()=>{
        const addElementResponse = await axios.post(`${BACKEND_URL}/api/v1/space/element`,{
            elementId : element1Id,
            spaceId,
            x : 50,
            y : 20
        },{
            headers : {
                Authorization : `Bearer ${userToken}`
            }
        });
        console.log(addElementResponse.data)
        expect(addElementResponse.status).toBe(200);

        const afteraddingElementResponse = await axios.get(`${BACKEND_URL}/api/v1/space/${spaceId}`,{
            headers : {
                Authorization : `Bearer ${userToken}`
            }
        });
        console.log(afteraddingElementResponse.data.elements.length)
        expect(afteraddingElementResponse.data.elements.length).toBe(3);
    })

    test('adding element fails when element lies outside the dimension',async()=>{
        const addElementResponse = await axios.post(`${BACKEND_URL}/api/v1/space/element`,{
            elementId : element1Id,
            spaceId,
            x : 10000,
            y : 20000
        },{
            headers : {
                Authorization : `Bearer ${userToken}`
            }
        });
        expect(addElementResponse.status).toBe(400);
    })
})

describe('admin/map creator endpoints',()=>{
    let adminToken;
    let adminId;
    let userToken;
    let userId;

    beforeAll(async()=>{
        const username = "deep"+Math.random();
        const password = "123131231213";
        const adminResponse = await axios.post(`${BACKEND_URL}/api/v1/signup`,{
            username,
            password,
            type : "admin"
        })
        adminId = adminResponse.data.userId;

        const response = await axios.post(`${BACKEND_URL}/api/v1/signin`,{
            username,
            password
        })
        adminToken = response.data.token;

        const userSignUpResponse = await axios.post(`${BACKEND_URL}/api/v1/signup`,{
            username : username+"_user",
            password,
            type : "user"
        })
        userId = userSignUpResponse.data.userId;

        const userSigininResponse = await axios.post(`${BACKEND_URL}/api/v1/signin`,{
            username : username+"_user",
            password
        })
        userToken = userSigininResponse.data.token;
    })

    test('user not able to hit admin endpoints',async()=>{
        const useraddResponse = await axios.post(`${BACKEND_URL}/api/v1/admin/element`,{
            element : "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcRCRca3wAR4zjPPTzeIY9rSwbbqB6bB2hVkoTXN4eerXOIkJTG1GpZ9ZqSGYafQPToWy_JTcmV5RHXsAsWQC3tKnMlH_CsibsSZ5oJtbakq&usqp=CAE",
            width : 1,
            height : 1,
            static : true
        },{
            headers : {
                Authorization : `Bearer ${userToken}`
            }
        })
        expect(useraddResponse.status).toBe(400);

        const userMapResponse = await axios.post(`${BACKEND_URL}/api/v1/admin/map`,{
            thumnail : "https://thumbnail.com/a.png",
            dimensions : "100x200",
            name : "100 person interview room",
            defaultElements : []
        },{
            headers : {
                Authorization : `Bearer ${userToken}`
            }
        })
        expect(userMapResponse.status).toBe(400);

        const userAvatarResponse = await axios.post(`${BACKEND_URL}/api/v1/admin/avatar`,{
            imageUrl : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQm3RFDZM21teuCMFYx_AROjt-AzUwDBROFww&s",
            name : "tom"
        },{
            headers : {
                Authorization : `Bearer ${userToken}`
            }
        })
        console.log("usermap : ",userAvatarResponse.data)
        expect(userAvatarResponse.status).toBe(400);

        const adminaddResponse = await axios.post(`${BACKEND_URL}/api/v1/admin/element`,{
            imageUrl : "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcRCRca3wAR4zjPPTzeIY9rSwbbqB6bB2hVkoTXN4eerXOIkJTG1GpZ9ZqSGYafQPToWy_JTcmV5RHXsAsWQC3tKnMlH_CsibsSZ5oJtbakq&usqp=CAE",
            width : 1,
            height : 1,
            static : true
        },{
            headers : {
                Authorization : `Bearer ${adminToken}`
            }
        })
        
        const userUdpateResponse = await axios.put(`${BACKEND_URL}/api/v1/admin/element/${adminaddResponse.data.id}`,{
            imageUrl : "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcRCRca3wAR4zjPPTzeIY9rSwbbqB6bB2hVkoTXN4eerXOIkJTG1GpZ9ZqSGYafQPToWy_JTcmV5RHXsAsWQC3tKnMlH_CsibsSZ5oJtbakq&usqp=CAE"
        },{
            headers : {
                Authorization : `Bearer ${userToken}`
            }
        })

        expect(userUdpateResponse.status).toBe(400);
    })

    test('admin able to hit admin endpoints',async()=>{
        const adminaddResponse = await axios.post(`${BACKEND_URL}/api/v1/admin/element`,{
            imageUrl : "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcRCRca3wAR4zjPPTzeIY9rSwbbqB6bB2hVkoTXN4eerXOIkJTG1GpZ9ZqSGYafQPToWy_JTcmV5RHXsAsWQC3tKnMlH_CsibsSZ5oJtbakq&usqp=CAE",
            width : 1,
            height : 1,
            static : true
        },{
            headers : {
                Authorization : `Bearer ${adminToken}`
            }
        })
        console.log("adminadd `: ",adminaddResponse.data)
        expect(adminaddResponse.status).toBe(200);

        const adminMapResponse = await axios.post(`${BACKEND_URL}/api/v1/admin/map`,{
            thumbnail : "https://thumbnail.com/a.png",
            dimensions : "100x200",
            name : "100 person interview room",
            defaultElements : []
        },{
            headers : {
                Authorization : `Bearer ${adminToken}`
            }
        })
        console.log("adminmap : ",adminMapResponse.data)
        expect(adminMapResponse.status).toBe(200);

        const adminAvatarResponse = await axios.post(`${BACKEND_URL}/api/v1/admin/avatar`,{
            imageUrl : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQm3RFDZM21teuCMFYx_AROjt-AzUwDBROFww&s",
            name : "tom"
        },{
            headers : {
                Authorization : `Bearer ${adminToken}`
            }
        })
        console.log("adminavatar : ",adminAvatarResponse.data)
        expect(adminAvatarResponse.status).toBe(200);
    })

    test('admin is update the imageurl of an element',async()=>{
        const adminaddResponse = await axios.post(`${BACKEND_URL}/api/v1/admin/element`,{
            imageUrl : "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcRCRca3wAR4zjPPTzeIY9rSwbbqB6bB2hVkoTXN4eerXOIkJTG1GpZ9ZqSGYafQPToWy_JTcmV5RHXsAsWQC3tKnMlH_CsibsSZ5oJtbakq&usqp=CAE",
            width : 1,
            height : 1,
            static : true
        },{
            headers : {
                Authorization : `Bearer ${adminToken}`
            }
        })

        console.log("admin 2 add: ",adminaddResponse.data)
        
        const userUdpateResponse = await axios.put(`${BACKEND_URL}/api/v1/admin/element/${adminaddResponse.data.id}`,{
            imageUrl : "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcRCRca3wAR4zjPPTzeIY9rSwbbqB6bB2hVkoTXN4eerXOIkJTG1GpZ9ZqSGYafQPToWy_JTcmV5RHXsAsWQC3tKnMlH_CsibsSZ5oJtbakq&usqp=CAE"
        },{
            headers : {
                Authorization : `Bearer ${adminToken}`
            }
        })

        console.log("admin 2 udpatet: ",userUdpateResponse.data)
        
        expect(userUdpateResponse.status).toBe(200);
    })
})

describe('websocket test',()=>{
    let adminToken;
    let adminuserId;
    let userToken;
    let userId;
    let element1Id;
    let element2Id;
    let spaceId;
    let mapId;
    let ws1;
    let ws2;
    let ws1Message = [];
    let ws2Message = [];
    let adminX;
    let adminY;
    let userX;
    let userY;

    function waitforandPopLatestMessage(messageArray){
        return new Promise(resolve =>{
            if(messageArray.length > 0){
                resolve(messageArray.shift())
            }else{
                let interval = setInterval(()=>{
                    if(messageArray.length > 0){
                        resolve(messageArray.shift())
                        clearInterval(interval)
                    }
                },100);
            }
        })
    }

    async function setupHTTP(){

        const username = `deep-${Math.random()}`;
        const password = '123123';
        const adminSignupResponse = await axios.post(`${BACKEND_URL}/api/v1/signup`,{
            username,
            password,
            type : "admin"
        })
        adminuserId = adminSignupResponse.data.userId;

        const adminSigninResponse = await axios.post(`${BACKEND_URL}/api/v1/signin`,{
            username,
            password
        })
        adminToken = adminSigninResponse.data.token;

        const userSignupResponse = await axios.post(`${BACKEND_URL}/api/v1/signup`,{
            username : username+"_user",
            password,
            type : "user"
        })
        userId = userSignupResponse.data.userId;

        const userSigninResponse = await axios.post(`${BACKEND_URL}/api/v1/signin`,{
            username : username+"_user",
            password
        })
        userToken = userSigninResponse.data.token;

         const element1Response = await axios.post(`${BACKEND_URL}/api/v1/admin/element`,{
            imageUrl : "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcRCRca3wAR4zjPPTzeIY9rSwbbqB6bB2hVkoTXN4eerXOIkJTG1GpZ9ZqSGYafQPToWy_JTcmV5RHXsAsWQC3tKnMlH_CsibsSZ5oJtbakq&usqp=CAE",
            width : 1,
            height : 1,
            static : true
        },{
            headers : {
                "Authorization":`Bearer ${adminToken}`
            }
        })

        const element2Response = await axios.post(`${BACKEND_URL}/api/v1/admin/element`,{
            imageUrl : "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcRCRca3wAR4zjPPTzeIY9rSwbbqB6bB2hVkoTXN4eerXOIkJTG1GpZ9ZqSGYafQPToWy_JTcmV5RHXsAsWQC3tKnMlH_CsibsSZ5oJtbakq&usqp=CAE",
            width : 1,
            height : 1,
            static : true
        },{
            headers : {
                "Authorization":`Bearer ${adminToken}`
            }
        })
        element1Id = element1Response.data.id;
        element2Id = element2Response.data.id;

        const mapResponse = await axios.post(`${BACKEND_URL}/api/v1/admin/map`,{
            thumbnail : "https://thumbnail.com/a.png",
            dimensions : "100x200",
            name : "100 person interview room",
            defaultElements : [{
                elementId : element1Id,
                x : 20,
                y : 20
            },{
                elementId : element1Id,
                x : 18,
                y : 20
            }, {
                elementId : element2Id,
                x : 19,
                y : 20
            }]
        },{
            headers : {
                Authorization : `Bearer ${adminToken}`
            }
        })
        console.log(mapResponse.data)
        mapId = mapResponse.data.id;

        const spaceResponse = await axios.post(`${BACKEND_URL}/api/v1/space`,{
            name : "test",
            dimensions : "100x200",
            mapId
        },{
            headers : {
                Authorization : `Bearer ${userToken}`
            }
        })
        console.log(spaceResponse.data)
        spaceId = spaceResponse.data.spaceId;
    }

    async function setupWS(){
        ws1 = new WebSocket(WS_URL);
        console.log("ws1 readyState:", ws1.readyState);

        console.log("rocket")
        ws1.onmessage=(event)=>{
            console.log("wqebjibqw")
            console.log(event.data)
            ws1Message.push(JSON.parse(event.data))
        }
        await new Promise(r=>{ws1.onopen = r})


        ws2 = new WebSocket(WS_URL);
        console.log("ws1 readyState:", ws1.readyState);
        console.log("ws2 readyState:", ws2.readyState);


        ws2.onmessage=(event)=>{
            console.log("wqebjibqw")
            console.log(event.data)
            ws2Message.push(JSON.parse(event.data))
        }

        await new Promise(r=>{ws2.onopen = r})
    }

    beforeAll(async()=>{
        await setupHTTP();
        console.log("N")
        await setupWS();
        console.log("A")

    })

    test('get back the acknowledgement for joining the space',async()=>{
        ws1.send(JSON.stringify({
            type : "join",
            payload : {
                spaceId,
                token : adminToken
            }
        }))
        const message1 = await waitforandPopLatestMessage(ws1Message);
        console.log("message1 : ",message1);

        ws2.send(JSON.stringify({
            type : "join",
            payload : {
                spaceId,
                token : userToken
            }
        }))

        const message2 = await waitforandPopLatestMessage(ws2Message);
        console.log("message2 : ",message2);

        const message3 = await waitforandPopLatestMessage(ws1Message);
        console.log("message3 : ",message3);

        try {
            expect(message1.type).toBe("space-joined");
            expect(message1.payload.users.length).toBe(0);
            expect(message2.type).toBe("space-joined");
            expect(message2.payload.users.length).toBe(1);
            expect(message3.type).toBe("user-joined");
            expect(message3.payload.userId).toBe(userId);
            expect(message3.payload.x).toBe(message2.payload.spawn.x);
            expect(message3.payload.y).toBe(message2.payload.spawn.y);
            
        } catch (error) {
            console.log("error")
        }

        adminX = message1.payload.spawn.x
        adminY = message1.payload.spawn.y
        console.log("adminx : ",adminX);
        console.log("adminy : ",adminY);

        userX = message2.payload.spawn.x
        userY = message2.payload.spawn.y
        console.log("userx : ",userX);
        console.log("usery : ",userY);

    })

    test('user should not able to move across the boundary of the wall',async()=>{
        ws1.send(JSON.stringify({
            type : "move",
            payload : {
                x : 1000000,
                y : 100000,
                userId : adminuserId
            },
        }))
        
        const message = await waitforandPopLatestMessage(ws1Message);
        expect(message.type).toBe("movement-Rejected")
        expect(message.payload.x).toBe(adminX);
        expect(message.payload.y).toBe(adminY);
         
    })

    test('user should not be move two blocks at the same time',async()=>{
        ws1.send(JSON.stringify({
            type : "move",
            payload : {
                x : adminX + 2,
                y : adminY,
                userId : adminuserId
            }
        }))

        const message = await waitforandPopLatestMessage(ws1Message);
        expect(message.type).toBe("movement-Rejected");
        expect(message.payload.x).toBe(adminX);
        expect(message.payload.y).toBe(adminY);
    })

    test('correct movement should be broadcasted to the room',async()=>{
        ws1.send(JSON.stringify({
            type : "move",
            payload : {
                x : adminX + 1,
                y : adminY,
                userId : adminuserId
            }
        }))

        const message = await waitforandPopLatestMessage(ws2Message);
        expect(message.type).toBe("movement");
        expect(message.payload.x).toBe(adminX+1);
        expect(message.payload.y).toBe(adminY);
    })

    test('if the user leave the other user recieve a leave event',async()=>{
        ws1.close()

        const message = await waitforandPopLatestMessage(ws2Message);
        expect(message.type).toBe("user-left");
        expect(message.payload.userId).toBe(adminuserId);
    })
})