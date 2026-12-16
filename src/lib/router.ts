export type ChatMessage = {
  role: string
  content: string
}

export function createSupportiveReply(messages: ChatMessage[]): string {
  const message = messages.at(-1)?.content.toLowerCase() ?? ""

  if (/\b(anxious|anxiety|panic|nervous|stressed|worry|worried)\b/.test(message)) {
    return "That sounds like a lot to carry. If it feels helpful, pause for one slow breath and name one thing you can see, one thing you can hear, and one thing you can feel. What feels most important right now?"
  }

  if (/\b(sad|lonely|grief|grieving|down|heartbroken|depressed)\b/.test(message)) {
    return "I’m sorry this feels heavy. You don’t have to solve everything at once—getting through this moment is enough. Would it help to talk about what’s weighing on you, or think of one small comfort for today?"
  }

  if (/\b(overwhelmed|too much|exhausted|burnt out|burned out)\b/.test(message)) {
    return "It makes sense to feel stretched when there’s a lot going on. Try choosing just one next step, or give yourself permission to pause. What’s one thing that can wait until later?"
  }

  if (/\b(happy|excited|proud|grateful|good news|great)\b/.test(message)) {
    return "I’m glad you shared that. It sounds like this moment matters to you—what part of it do you most want to remember?"
  }

  return "Thank you for sharing that with me. What feels most important about it to you right now? We can take it one step at a time."
}

export async function chatWithOpenRouter(messages: ChatMessage[]) {
  return {
    choices: [{ message: { content: createSupportiveReply(messages) } }],
  }
}
