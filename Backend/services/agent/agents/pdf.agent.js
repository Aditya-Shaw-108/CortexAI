import getModel from "../config/llmModels.js";
import { generatePdf } from "../utils/generatePdf.js";
import { randomUUID } from "crypto";
import { uploadToS3 } from "../utils/uploadToS3.js";
import { getFromS3 } from "../utils/getFromS3.js";

const pdfAgent = async(state) =>{
try{
    const llm = await getModel("pdf");
    const prompt = `
    You are an expert PDF document content generator.

Create well-structured, professional, and informative document content based on the user's topic.

Generate 4–8 sections.
Each section must contain 3–6 concise but meaningful bullet points.

Use clear headings and maintain logical content flow.

Return ONLY valid JSON.
Do NOT return Markdown.
Do NOT return explanations.
Do NOT include code fences.

Structure:
{
  "title": "",
  "subtitle": "",
  "sections": [
    {
      "heading": "",
      "points": []
    }
  ]
}

Topic:
${state.prompt}
    `
    const data = await llm.invoke(prompt)
    const res = JSON.parse(data.content)

    const buffer = await generatePdf(res);
    const filename = `pdf-${randomUUID()}.pdf`

    await uploadToS3(filename,buffer, "application/pdf");

    const downloadUrl = await getFromS3(filename,24*60*60);

    return{
        ...state,
        aiResponse:`PDF Generated Sucessfully
        [Click to see](${downloadUrl})
        ExpiresIn 24 hour
        `
    }

}catch(err){
    console.log(err);
    return{
        ...state,
        aiResponse:`Failed to generate Pdf`
    }
}
}

export default pdfAgent