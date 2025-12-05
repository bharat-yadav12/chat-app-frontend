import axios from "axios";
const baseURL = import.meta.env.VITE_API_BASE || "http://localhost:3000";

export const StatusCode = {
    NotFound:404,
    Forbidden:403,
    BadRequest: 400,
    ManyRequest: 429,
    ServerError: 500,
    UnAuthorized: 401,
    Success: 200,
    Created: 201,
    Error: "error",
    NetworkError: "Network Error"
}
class axiosInstance {
    _axiosInstance;

    constructor(){
        this._axiosInstance = axios.create({
            baseURL,
            timeout:100000,
        })
        this._axiosInstance.interceptors.request.use(
            (config) => {
              config.headers = {
                  ...config.headers,
                  ...this.getHeader()
              }
             return config;
            },
            (error) => {
                return Promise.reject(error);
            }
        )
        this._axiosInstance.interceptors.response.use(
            (response) => {
                return response;
            },
            async (err) => {
                const errCode = err?.response?.status;
                const originalConfig = err.config;
               console.log("error code is ",errCode);
                if(
                    StatusCode.UnAuthorized === errCode &&
                    this.getToken() &&
                    this.getRefreshToken() &&
                    !originalConfig._retry
                ){
                    originalConfig._retry = true;
                    return await this.handleRefreshToken(originalConfig);
                }
                else if(StatusCode.BadRequest === errCode){
                    console.log("BadRequest please try again");
                }
                else if(StatusCode.ServerError === errCode){
                    console.log("Something went wrong,try again after some minutes!");
                }
                else if (errCode === StatusCode.NetworkError) {
                    console.log("Connection network error, Please check network!");
                }
                else if (errCode === StatusCode.ManyRequest) {
                    console.log("Many requests, try again after some minutes!");
                }
                return Promise.reject(err);
            }
        )
    }

    fetch(url){
        return this._axiosInstance.get(url);
    }

    put(url,payload){
        return this._axiosInstance.put(url,payload);
    }
    patch(url,payload){
        return  this._axiosInstance.patch(url,payload);
    }
    post(url,payload){
        return this._axiosInstance.post(url,payload);
    }
    delete(url,payload){
       return  this._axiosInstance.delete(url,payload);
    }
    getHeader(){
      
        const token = localStorage.getItem("lp");
          console.log("get header is called and token is ",token);
        if(token){
            return {Authorization:`Bearer ${token}`};
        }
        else{
         return {};
        }
    }
    getToken(){
       const token = localStorage.getItem("lp");
         console.log("get token is called and token is  ",token);
       return token || "";
    }
    getRefreshToken(){
       const token = localStorage.getItem("rlp");
       console.log("get refresh token is called and token is (refresh token ) ",token)
       return token || "";
    }

    async handleRefreshToken(originalConfig){
        const oldRefreshToken = this.getRefreshToken();
        console.log("handle refresh tokne is called and old token is ",oldRefreshToken)
       try {
         const rs = await this._axiosInstance.post("/api/v1/users/refresh-token",{
            oldToken:oldRefreshToken
        })
        console.log("rs is ",rs);
        const {accessToken,refreshToken} =  rs.data.data;
        localStorage.setItem("lp",accessToken);
        localStorage.setItem("rlp",refreshToken);
        return this._axiosInstance(originalConfig)
       } catch (error) {
        return Promise.reject(error);
       }
    }


}

const axiosInstanceclient = new axiosInstance();
export {axiosInstanceclient}