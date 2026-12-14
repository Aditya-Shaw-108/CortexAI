import speechToText from "../src/features/speechToTText";

let mediaRecorder;
let audioChunks = [];

export const startRecording = async()=>{
    const stream = await navigator.mediaDevices.getUserMedia({
        audio:true,
    })

    mediaRecorder = new MediaRecorder(stream);

    mediaRecorder.ondataavailable = (event) =>{
        audioChunks.push(event.data)
    }

    mediaRecorder.start();

}

export const stopRecording = async () => {
    mediaRecorder.stop();

    const audioBlob = await new Promise((resolve) => {
        mediaRecorder.onstop = () => {
            resolve(new Blob(audioChunks, {
                type: mediaRecorder.mimeType
            }));
        }
    });

    audioChunks = [];
    return audioBlob;
}

