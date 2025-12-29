    

export const localhost = `http://localhost:9000/api/`;


export const setLocalStorage = (Token) => {
    localStorage.setItem("Token", JSON.stringify(Token))
}