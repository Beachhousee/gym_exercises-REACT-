 export const exerciseOptions = {
  method: 'GET',
  headers: {
    'x-rapidapi-key': 'ad5b2ff654msh5168d53619a98e9p10a907jsn82575b4fe6a9',
    'x-rapidapi-host': process.env.REACT_APP_RAPID_API_KEY
  }
};


export const fetchData =async (url,options) =>{
const response =await fetch(url,options);
const data =await response.json();
return data;
}