import ApiConfig from "./apiConfig"

export const userLogin=async (data)=>{
    try {
        const response = await ApiConfig.post('/user/user_login',data)
        return response.data
    } catch (error) {
        throw error
    }
}

export const createNewUser=async (data)=>{
    try {
        const response = await ApiConfig.post('/user/create_new_user',data)
        return response
    } catch (error) {
        throw error
    }
}


export const getUserDetails=async ()=>{
    try {
        const response = await ApiConfig.get('/user/user_details')
        return response.data
    } catch (error) {
        throw error
    }
}
