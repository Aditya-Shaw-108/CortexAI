import { signInWithPopup } from "firebase/auth";
import {auth ,googleProvider} from "../../utils/firebase";


const googlelogin = async()=>{
    try{
        const result = await signInWithPopup(auth, googleProvider);

        const user = result.user
        const idToken = await user.getIdToken();

        return{
            idToken
        }

    }catch(err){
        console.log(`Error occured while logging in with google, ${err}`);
        throw err
    }
    
}

export default googlelogin