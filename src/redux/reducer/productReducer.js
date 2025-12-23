const initialState={
    product:[],

}


export const productReducer=(state=initialState,action)=>{
    if(action.type==='ADD_TO_PRODUCT'){
        console.log("add to product cart",action.payload)
        return state;

    }
    else{
        return state;
    }
}


