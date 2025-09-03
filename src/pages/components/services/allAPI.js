import commonAPI from "./commonAPI";
import SERVER_URL from "./server_Url";

// api for add video

export const addVideoAPI = async (reqBody) => {
    return await commonAPI("POST", `${SERVER_URL}/allVideos`, reqBody)
}

// api for get all video

export const getVideoAPI = async () => {
    return await commonAPI("GET", `${SERVER_URL}/allVideos`, "")
}

// api for delete video

export const deleteVideoAPI = async (videoId) => {
    return await commonAPI("DELETE", `${SERVER_URL}/allVideos/${videoId}`, "")
}

// api for save history

export const saveHistoryAPI = async (reqBody) => {
    return await commonAPI("POST", `${SERVER_URL}/history`, reqBody)
}

// api for get history

export const getHistoryAPI = async () => {
    return await commonAPI("GET", `${SERVER_URL}/history`, "")
}

//api for add category

export const categoryAPI = async (reqBody) => {
    return await commonAPI("POST", `${SERVER_URL}/category`, reqBody)
}


export const getCategoryAPI = async () => {
    return await commonAPI("GET", `${SERVER_URL}/category`, "")
}


export const deleteCategoryAPI = async (categoryId) => {
    return await commonAPI("DELETE", `${SERVER_URL}/category/${categoryId}`, "")
}

export const updateCategoryAPI = async (categoryId,reqBody) => {
    return await commonAPI("PUT", `${SERVER_URL}/category/${categoryId}`,reqBody)
}

export const deleteHistoryAPI = async (histId) => {
    return await commonAPI("DELETE", `${SERVER_URL}/history/${histId}`, "")
}
