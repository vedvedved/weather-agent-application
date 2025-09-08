export async function sendWeatherReply(userInput: string): Promise<string> {
  try {
    const response = await fetch(
      "https://millions-screeching-vultur.mastra.cloud/api/agents/weatherAgent/stream",
      {
        method: "POST",
        headers: {
          Accept: "*/*",
          "Content-Type": "application/json",
          "x-mastra-dev-playground": "true",
        },
        body: JSON.stringify({
          messages: [{ role: "user", content: userInput }],
          runId: "weatherAgent",
          maxRetries: 2,
          maxSteps: 5,
          temperature: 0.5,
          topP: 1,
          runtimeContext: {},
          threadId: "vedikaJamdar",
          resourceId: "weatherAgent",
        }),
      }
    );

    if (!response.ok) {
      if (response.status >= 500) return "⚠️ Server error. Please try again later.";
      return "⚠️ Something went wrong. Please check your input.";
    }

    if (!response.body) {
      return "⚠️ No response received from server.";
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder("utf-8");
    let result = "";

    //handle streaming response
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      const chunk = decoder.decode(value, { stream: true });
      const matches = chunk.match(/0:"([^"]+)"/g);

      if (matches) matches.forEach((m) => (result += m.replace(/0:"|"/g, "")));
    }

    return result.trim() || "I couldn’t fetch the weather right now.";
  } catch (error) {
    console.error("Weather Agent Error:", error);
    return "⚠️ Unable to contact Weather Agent. Please check your network.";
  }
}
