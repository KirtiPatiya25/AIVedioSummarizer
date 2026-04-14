const Groq = require('groq-sdk');

const client = new Groq({
  apiKey: process.env.GROQ_API_KEY
});

const summarizeVideo = async (videoId, videoUrl) => {
  try {
    const response = await client.chat.completions.create({
      model: 'llama-3.3-70b-versatile',
      messages: [
        {
          role: 'user',
          content: `You are an expert video summarizer. Generate a summary for this YouTube video: ${videoUrl}

Respond in this EXACT JSON format only, no extra text, no markdown:
{
  "title": "video title",
  "summary": "3 paragraph summary",
  "keyPoints": ["point 1", "point 2", "point 3", "point 4", "point 5"],
  "quiz": [
    {
      "question": "question text",
      "options": ["A) option1", "B) option2", "C) option3", "D) option4"],
      "correct": 0,
      "explanation": "why correct"
    },
    {
      "question": "question text",
      "options": ["A) option1", "B) option2", "C) option3", "D) option4"],
      "correct": 1,
      "explanation": "why correct"
    },
    {
      "question": "question text",
      "options": ["A) option1", "B) option2", "C) option3", "D) option4"],
      "correct": 2,
      "explanation": "why correct"
    },
    {
      "question": "question text",
      "options": ["A) option1", "B) option2", "C) option3", "D) option4"],
      "correct": 0,
      "explanation": "why correct"
    },
    {
      "question": "question text",
      "options": ["A) option1", "B) option2", "C) option3", "D) option4"],
      "correct": 3,
      "explanation": "why correct"
    }
  ]
}`
        }
      ],
      temperature: 0.7,
      max_tokens: 1500
    });

    const content = response.choices[0].message.content;
    console.log('Groq response:', content);

    const clean = content.replace(/```json|```/g, '').trim();
    const parsed = JSON.parse(clean);
    return parsed;

  } catch (error) {
    console.log('Groq Error:', error.message);
    throw new Error('Groq AI failed: ' + error.message);
  }
};

module.exports = { summarizeVideo };