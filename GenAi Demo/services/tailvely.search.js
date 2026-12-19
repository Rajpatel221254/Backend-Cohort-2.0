import { tavily } from "@tavily/core";

export async function tavilySearch({ input }) {
  const tvly = tavily({
    apiKey: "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",
  });

  console.log("🔎 TOOL CALLED: Tavily Search");
  console.log("Query:", input);

  const response = await tvly.search(input);

  const formattedResults = response.results
    .map(
      (r, i) =>
        `${i + 1}. ${r.title}\n${r.content}\nSource: ${r.url}\n`
    )
    .join("\n");

  return formattedResults;
}