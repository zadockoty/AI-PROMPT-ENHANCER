function enhancePrompt() {
  const original = document.getElementById('originalPrompt').value.trim();
  const style = document.getElementById('style').value;
  const resultBox = document.getElementById('result');

  if (!original) {
    resultBox.innerHTML = '<span class="text-red-400">Please enter a prompt first.</span>';
    return;
  }

  let enhanced = "";

  const role = "You are an expert professional with deep knowledge in the relevant field.";
  const thinking = "Think step by step before answering.";
  const format = "Structure your response clearly with headings and bullet points where helpful.";

  if (style === "balanced") {
    enhanced = `${role}

${thinking}

Task: ${original}

Requirements:
- Be clear, practical and actionable
- Avoid unnecessary fluff
- ${format}
- If relevant, include examples`;
  } 
  else if (style === "detailed") {
    enhanced = `${role}

Before answering, carefully analyze the request and break it down into parts.

Task: ${original}

Please follow this structure:
1. Quick understanding of the goal
2. Detailed step-by-step solution
3. Key tips or best practices
4. Potential mistakes to avoid
5. Final polished output

Be thorough and precise.`;
  }
  else if (style === "creative") {
    enhanced = `You are a highly creative and insightful expert.

Task: ${original}

Approach this with originality and depth. 
- Use vivid language where appropriate
- Offer unique angles or unexpected ideas
- Make it engaging and memorable
- Still keep it useful and clear`;
  }
  else if (style === "technical") {
    enhanced = `You are a senior technical expert.

Task: ${original}

Respond with high precision:
- Use correct terminology
- Be concise but complete
- Include technical details when relevant
- Structure the answer logically
- Highlight assumptions if any`;
  }
  else if (style === "short") {
    enhanced = `You are a concise expert.

Task: ${original}

Give a clear, direct and high-quality answer.
Keep it short, useful and well-structured.
No unnecessary introductions.`;
  }

  resultBox.innerText = enhanced;
}

function copyResult() {
  const text = document.getElementById('result').innerText;
  if (text.includes("will appear here") || text.includes("Please enter")) {
    alert("Nothing to copy yet!");
    return;
  }
  navigator.clipboard.writeText(text).then(() => {
    alert("Enhanced prompt copied!");
  });
}

// Allow Ctrl + Enter to enhance
document.getElementById('originalPrompt').addEventListener('keydown', function(e) {
  if (e.ctrlKey && e.key === 'Enter') {
    enhancePrompt();
  }
});
