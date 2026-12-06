export type BlockType =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "code"; language?: string; code: string }
  | { type: "image"; src: string; alt: string; caption: string };

export type BlogPost = {
  slug: string;
  title: string;
  date: string;
  summary: string;
  tags: string[];
  readingTime?: string;
  published: boolean;
  content: BlockType[];
};

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "what-happens-when-you-send-a-prompt",
    title: "What happens when you send a prompt to an LLM",
    date: "2026-12-06",
    summary:
      "A walk through the pipeline from your text to the next token, step by step.",
    tags: ["ai", "llm", "fundamentals"],
    readingTime: "5 min read",
    published: true,
    content: [
      {
        type: "p",
        text: "When you type a prompt into a chat app, the model does not read it the way you do. It breaks the text into pieces, turns those pieces into numbers, and predicts one piece at a time until the response is complete.",
      },
      { type: "h2", text: "The pipeline" },
      {
        type: "image",
        src: "/blog/prompt-pipeline.png",
        alt: "Flow diagram: input prompt, tokenization, embeddings, transformer blocks, next-token prediction, generated response",
        caption:
          "Input → tokenization → embeddings → transformer → next-token prediction → response",
      },
      { type: "h2", text: "Tokenization and embeddings" },
      {
        type: "p",
        text: "The input is split into tokens, which are small units of text. Each token is then mapped to an embedding, a list of numbers that represents its meaning in context.",
      },
      { type: "h2", text: "Attention and the transformer" },
      {
        type: "p",
        text: "Transformer blocks use self-attention to work out which earlier tokens matter most for each word. A feed-forward network then processes those results before passing them on.",
      },
      { type: "h2", text: "Predicting the next token" },
      {
        type: "p",
        text: "The model calculates a probability for every possible next token, picks one, adds it to the text, and repeats. This loop is autoregressive generation.",
      },
      { type: "h2", text: "What I took from this" },
      {
        type: "ul",
        items: [
          "The model predicts tokens. It does not look up answers.",
          "Context matters: the same question with different surrounding text can produce a different answer.",
          "Understanding this helped me design prompts and handle RAG results more carefully.",
        ],
      },
    ],
  },
  {
    slug: "ai-models-llms-and-genai",
    title: "AI models, LLMs, and GenAI: how they relate",
    date: "2026-12-03",
    summary: "The three terms people often mix up, explained by what each one covers.",
    tags: ["ai", "fundamentals", "llm"],
    readingTime: "4 min read",
    published: true,
    content: [
      {
        type: "p",
        text: "An AI model is a trained mathematical system that learns patterns from data and uses them to make predictions or perform tasks. Image recognition, speech recognition, and text generation are all examples.",
      },
      { type: "h2", text: "What is an LLM" },
      {
        type: "p",
        text: "A large language model (LLM) is a type of AI model trained on a vast amount of text and code so it can understand and generate human-like language. It uses the transformer architecture and self-attention to track relationships between words in context, then predicts the most likely next token. You can think of it as a prediction engine.",
      },
      { type: "h2", text: "What is Generative AI" },
      {
        type: "p",
        text: "Generative AI (GenAI) is the broader category of AI systems that create new content: text, images, audio, video, code, or 3D assets. Rather than only classifying data or predicting labels from existing data, it produces something new.",
      },
      { type: "h2", text: "How they relate" },
      {
        type: "p",
        text: "Every LLM is a generative AI, but not every generative AI is an LLM. LLMs are a specialized branch focused on language, code, and structured reasoning. Other generative systems handle images, audio, and video.",
      },
      {
        type: "ul",
        items: [
          "Scope: GenAI covers all content-creating AI. LLMs focus on language and reasoning.",
          "Output: GenAI produces text, images, video, audio, music, and 3D models. LLMs primarily produce text and code.",
          "Core architecture: GenAI uses transformers, diffusion models, GANs, and VAEs. LLMs are stacked transformers built around self-attention.",
          "Generation process: GenAI varies by modality, from iterative denoising for images to sequential token prediction for text. LLMs predict the next token one step at a time across a context window.",
        ],
      },
    ],
  },
  {
    slug: "openai-chatgpt-and-gpt-models",
    title: "OpenAI, ChatGPT, and GPT models: what's the difference",
    date: "2026-12-04",
    summary:
      "Three names that often get used interchangeably, and what each one actually refers to.",
    tags: ["ai", "fundamentals", "openai"],
    readingTime: "3 min read",
    published: true,
    content: [
      {
        type: "p",
        text: "People often use OpenAI, ChatGPT, and GPT models as if they were the same thing. They are related, but each one refers to something different.",
      },
      { type: "h2", text: "OpenAI" },
      {
        type: "p",
        text: "OpenAI is a research company that builds AI products and AI models. It trains models and makes them available through products like ChatGPT and through APIs.",
      },
      { type: "h2", text: "ChatGPT" },
      {
        type: "p",
        text: "ChatGPT is an AI product built by OpenAI. It is the user interface that lets people ask questions and get answers from AI models.",
      },
      { type: "h2", text: "GPT models" },
      {
        type: "p",
        text: "A GPT model is an AI model developed and trained by OpenAI. It is available through ChatGPT and through the API.",
      },
      { type: "h2", text: "Summary" },
      {
        type: "ul",
        items: [
          "OpenAI builds the models and the products.",
          "ChatGPT is the chat interface people use.",
          "The GPT model is the engine that generates the answers.",
        ],
      },
    ],
  },
  {
    slug: "inside-the-transformer",
    title: "Inside the transformer: tokens, attention, and training",
    date: "2026-12-08",
    summary:
      "How text becomes embeddings, how attention connects tokens, and how training improves the model.",
    tags: ["ai", "llm", "transformers"],
    readingTime: "6 min read",
    published: true,
    content: [
      {
        type: "p",
        text: "An LLM converts input text into tokens, which are mapped into numerical representations called embeddings. It then uses a transformer neural network and an attention mechanism to analyze the relationships between tokens and their surrounding context.",
      },
      { type: "h2", text: "The layers" },
      {
        type: "ul",
        items: [
          "Input data and tokenization: text is split into tokens.",
          "Embeddings layer: each token is converted into a list of numbers.",
          "Transformer blocks: each block contains self-attention and a feed-forward network.",
          "Self-attention: each token weighs how much it should consider every other token in the context.",
          "Feed-forward network: each token's representation is processed further after attention.",
          "Output layer: the model produces a probability for each possible next token.",
        ],
      },
      { type: "h2", text: "Training and loss optimization" },
      {
        type: "p",
        text: "During training, the model predicts the next token in text it has seen, and a loss function measures how wrong that prediction was. An optimizer then adjusts the model's weights to reduce that error across a very large amount of data. Repeating this process turns random weights into a model that produces useful text.",
      },
    ],
  },
  {
    slug: "genai-beyond-text",
    title: "GenAI beyond text: diffusion, audio, and multimodal models",
    date: "2026-12-09",
    summary:
      "How image, video, audio, and multimodal models differ from text LLMs.",
    tags: ["ai", "genai", "diffusion"],
    readingTime: "4 min read",
    published: true,
    content: [
      {
        type: "p",
        text: "Text LLMs predict tokens one after another. Other generative AI systems use architectures suited to continuous media like images, audio, and video.",
      },
      { type: "h2", text: "Diffusion models for images and video" },
      {
        type: "p",
        text: "Unlike text LLMs, diffusion models start with random static noise and remove it step by step. A language encoder provides text embeddings that guide each step, until a coherent image or video is generated.",
      },
      { type: "h2", text: "Audio and speech generation" },
      {
        type: "p",
        text: "Audio models convert text or acoustic tokens into spectrogram representations. Neural waveform models then synthesize realistic voice, music, or sound effects.",
      },
      { type: "h2", text: "Native multimodal models" },
      {
        type: "p",
        text: "Unified architectures, such as modern GPT and Gemini systems, tokenize text, image patches, and audio waveforms into a shared representation space. This lets one model understand and generate across modalities.",
      },
    ],
  },
  {
    slug: "llms-as-orchestrators",
    title: "How LLMs and GenAI work together in AI apps",
    date: "2026-12-10",
    summary:
      "Why the LLM acts as the orchestrator while specialized generative models act as tools.",
    tags: ["ai", "llm", "architecture"],
    readingTime: "3 min read",
    published: true,
    content: [
      {
        type: "p",
        text: "In modern AI apps, the LLM acts as the central orchestrator and reasoning brain, while specialized generative engines work as connected tools.",
      },
      { type: "h2", text: "A typical flow" },
      {
        type: "p",
        text: "When you type a prompt asking for an image, a diagram, or a voice response, the LLM first interprets your intent. It then rewrites or restructures the prompt and routes the task to a diffusion or audio model, which renders the final output.",
      },
      {
        type: "ul",
        items: [
          "Interpret: the LLM works out what you want.",
          "Rewrite: it turns your request into a clearer prompt for the specialist model.",
          "Route: it sends the task to a diffusion, audio, or other generative model.",
          "Return: the final output goes back to the user.",
        ],
      },
    ],
  },
];

export function getAllPosts(): BlogPost[] {
  return BLOG_POSTS.filter((post) => post.published).sort((a, b) =>
    a.date < b.date ? 1 : -1,
  );
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return getAllPosts().find((post) => post.slug === slug);
}
