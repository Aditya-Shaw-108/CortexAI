import searchTool from "../config/tavily.js"

const searchAgent = async(state) =>{
    try{
        const results = await searchTool.invoke({
        query: state.prompt,   
        });
        // console.log("search agent=====>"  ,results.results)
        return{
            ...state,
            searchResults:results.results,
            images:results.images
        }

    }catch(err){
        console.log("error occured in search agent ",err)
        return{
            ...state,
            searchResults:[],
            images:[]
        }
    }

}

export default searchAgent