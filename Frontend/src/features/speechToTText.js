import api from "../../utils/axios";

const speechToText = async(audioBlob)=>{
    console.log("hi");
    try{
        
        const formData = new FormData();
        formData.append("audio", audioBlob, "recording.webm");

        const response = await api.post("/agent/transcribe/",formData);

        // console.log(response.data);
        return response.data

    }catch(err){
        console.log("Transcription error: ",err)
    }
}

export default speechToText