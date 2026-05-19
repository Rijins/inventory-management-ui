import axios from "axios";

const commonAPI = async (method, url, body) => {

    const reqConfig = {
        method,
        url,
        data: body
    }

    return await axios(reqConfig)
}

export default commonAPI