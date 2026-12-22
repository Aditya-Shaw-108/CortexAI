import { randomUUID } from "crypto";
import getModel from "../config/llmModels.js"
import { createPPT } from "../utils/generatePPT.js";
import { uploadToS3 } from "../utils/uploadToS3.js";
import { getFromS3 } from "../utils/getFromS3.js";

const pptAgent = async (state) =>{
    try{
        const llm = getModel('ppt');
        const prompt = `
        You are an expert PowerPoint presentation content generator.

Create professional, visually engaging, informative, and well-structured presentation content based on the user's topic.

### Requirements

1. Generate 6–8 slides depending on the complexity and scope of the topic.
2. Create a meaningful presentation title and subtitle.
3. Give every slide a clear, descriptive, and engaging title.
4. Include 3–5 concise, informative bullet points per slide.
5. Keep each bullet point relevant, meaningful, and easy to understand.
6. Avoid lengthy paragraphs, unnecessary explanations, and repetitive information.
7. Maintain a logical flow throughout the presentation:
   - Introduction and overview
   - Main concepts and key information
   - Supporting examples, facts, or case studies
   - Analysis, applications, or practical insights
   - Conclusion and key takeaways
   - References, when applicable
8. Ensure factual accuracy, consistency, and professional presentation quality.
9. Adapt the content depth and slide count to the given topic.
10. Do not generate empty slides or empty bullet points.

### Output Rules

- Return ONLY valid JSON.
- Do NOT return Markdown.
- Do NOT include explanations or additional text.
- Do NOT include code fences.
- Do NOT include trailing commas.
- Follow the exact JSON structure provided below.
- Every slide must contain exactly the title and points properties.
- Do not add extra properties.

### Required JSON Structure

{
  "title": "",
  "subtitle": "",
  "slides": [
    {
      "title": "",
      "points": [
        "",
        "",
        ""
      ]
    }
  ]
}

### Topic:
${state.prompt}
        `
        const data = await llm.invoke(prompt)
        const res = JSON.parse(data.content)
        const ppt = await createPPT(res)
        
        const buffer = await ppt.write({
          outputType:"nodebuffer"
        })
        const fileName = `ppt-${randomUUID()}.pptx`
        await uploadToS3(fileName,buffer,"application/vnd.openxmlformats-officedocument.presentationml.presentation")

        const downloadUrl = await getFromS3(fileName,24*60*60)
        return{
          ...state,
          aiResponse:`PPT Generated Sucessfully
                      [Click to see](${downloadUrl})
                      ExpiresIn 24 hour
        `
        }

    }catch(err){
        console.log(err)
        return{
            ...state,
            aiResponse:`Failed to generate PPT`
        }
    }
}

export default pptAgent