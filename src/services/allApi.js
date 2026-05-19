import commonAPI from "./commonAPI";

const SERVER_URL = "https://inventorymanagementserver-7e5p.onrender.com"

export const addProductAPI = async (data) => {
    return await commonAPI(
        "POST",
        `${SERVER_URL}/products`,
        data
    )
}

export const getProductsAPI = async () => {
    return await commonAPI(
        "GET",
        `${SERVER_URL}/products`,
        {}
    )
}

export const deleteProductAPI = async (id) => {
    return await commonAPI(
        "DELETE",
        `${SERVER_URL}/products/${id}`,
        {}
    )
}


export const updateProductAPI = async (id, data) => {
    return await commonAPI(
        "PUT",
        `${SERVER_URL}/products/${id}`,
        data
    )
}