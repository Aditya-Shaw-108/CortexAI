import 'dotenv/config'
import { TavilySearch } from "@langchain/tavily";


const searchTool = new TavilySearch({
  maxResults: 1,
  topic: "general",
  includeImages: true,
  apiKey: process.env.TAVILY_API_KEY,
});

export default searchTool