import { END, START, StateGraph} from "@langchain/langgraph";
import agentState from "./state.js";
import routerAgent from "../agents/router.agent.js";
import chatAgent from "../agents/chat.agent.js";
import searchAgent from "../agents/search.agent.js";
import codingAgent from "../agents/coding.agent.js";
import pdfAgent from "../agents/pdf.agent.js";
import pptAgent from "../agents/ppt.agent.js";
import visionAgent from "../agents/vision.agent.js";
// import STT from "../agents/speechToText.agent.js";


const workflow = new StateGraph(agentState)

workflow.addNode("router",routerAgent)
workflow.addNode("chat",chatAgent)
workflow.addNode("search",searchAgent)
workflow.addNode("coding",codingAgent)
workflow.addNode("pdf",pdfAgent)
workflow.addNode("ppt",pptAgent)
workflow.addNode("vision",visionAgent)
// workflow.addNode("STT",STT)


workflow.addEdge( START,"router")
workflow.addConditionalEdges("router",(state)=>{
    switch(state.agent){
        case "search": return "search";
        case "coding": return "coding";
        case "pdf": return "pdf";
        case "ppt": return "ppt";
        case "vision": return "vision";
        case "chat": return "chat";
        // case "STT": return "STT"
        default: return "chat"
    }
})
workflow.addEdge("search","chat")
workflow.addEdge("chat",END)
workflow.addEdge("coding",END)
workflow.addEdge("ppt",END)
workflow.addEdge("pdf",END)
workflow.addEdge("vision",END)
// workflow.addEdge("STT",END)

const graph = workflow.compile();
export default graph