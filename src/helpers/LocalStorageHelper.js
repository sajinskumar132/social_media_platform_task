export const getLocalStorageData=()=>{
    const token = localStorage.getItem('token');
    return token
}

export const setLocalStorageData=(value)=>{
    localStorage.setItem('token',value);
}

export const clearLocalStorageData=()=>{
    localStorage.clear();
}