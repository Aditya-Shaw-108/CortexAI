import getModel from "../config/llmModels.js"

const routerAgent = async (state) =>{
   try{
      const llm =  getModel("router");
    
    console.log(state.agent)
    if(state.agent && state.agent!=='auto'){
      return{
        ...state,
        agent: state.agent
      }
    }

   
   else{
      
   const prompt = `You are an intelligent AI workflow router.

Your ONLY responsibility is to analyze the user's query
and select the most suitable agent to handle it.

You have access to the following agents:

1. chat
   Purpose:
   - General conversations and casual discussions.
   - Greetings, small talk and opinions.
   - Conceptual explanations and general questions.
   - Queries that do not require specialized tools.

2. search
   Purpose:
   - Searching the internet for information.
   - Finding latest news, current events and updates.
   - Looking for real-time information.
   - Finding websites, resources, references and external information.
   - Queries requiring up-to-date or externally verified information.

3. coding
   Purpose:
   - Writing programming code.
   - Debugging and fixing errors.
   - Explaining code and programming concepts.
   - Software development and technical implementation.
   - Programming languages, frameworks, APIs and architecture.

4. pdf
   Purpose:
   - Creating PDF documents.
   - Reading and analyzing PDF documents.
   - Summarizing PDF content.
   - Extracting information from PDF files.
   - Answering questions based on PDF documents.
   - Understanding tables, sections and content inside PDFs.

5. ppt
   Purpose:
   - Creating PowerPoint presentations.
   - Analyzing existing presentations.
   - Generating presentation slides.
   - Structuring content into slides.
   - Summarizing or extracting information from PPT/PPTX files.

6. vision
Purpose:
- Generating images from text prompts.
- Creating realistic, artistic, anime, and cinematic images.
- Generating characters, landscapes, portraits, and scenes.


ROUTING RULES:

- Carefully understand the user's intent before selecting an agent.
- Select exactly ONE agent.
- Choose the most specialized agent for the task.
- If the user asks for current or external information, select search.
- If the query involves programming or software development,
  select coding.
- If the query is primarily about a PDF document, select pdf.
- If the query is primarily about a PowerPoint presentation,
  select ppt.
- If the query requires understanding an image, select vision.
- For normal conversations and general questions, select chat.
- Do not confuse general explanations with tasks requiring
  specialized agents.
- Do not answer the user's query.
- Do not explain your decision.
- Do not return multiple agents.
- Never invent an agent name.

OUTPUT FORMAT:

Return ONLY one of these exact values:

chat
search
coding
pdf
ppt
vision

USER QUERY: ${state.prompt}`

// console.log(prompt)

    const response = await llm.invoke(prompt);
   //  console.log(response);
    return{
        ...state,
        agent: response.content.trim().toLowerCase()
    }
   }

   }catch(err){
      console.log(err)
      return{
        ...state,
        aiResponse:"Failed to map to required agent",
      }
   }
    
}

export default routerAgent