// src/llm/openAi.js
const { OpenAI } = require("openai");
const { BaseProvider } = require('@agnostic-agents/core');
const { completionState } = require('@agnostic-agents/core');
const { RetryManager } = require('@agnostic-agents/core');
const fs = require('fs');
const path = require('path');

class OpenAIAdapter extends BaseProvider {
  /**
   * @param {string} apiKey - OpenAI API key
   * @param {object} options - Configuration options
   * @param {string} [options.model] - e.g., "gpt-4o-mini"
   * @param {number} [options.maxRetries=3] - Number of retries (passed to RetryManager)
   */
  constructor(apiKey, options = {}) {
    super({
      ...options,
      capabilities: {
        toolCalling: true,
        embeddings: true,
        imageAnalysis: true,
        imageGeneration: true,
        audioTranscription: true,
        audioGeneration: true,
      },
    });
    this.apiKey = apiKey;
    this.openai = new OpenAI({ apiKey, maxRetries: 0 });
    this.model = options.model || "gpt-4o-mini";
    this.retryManager = options.retryManager || this.retryManager;
  }

  /**
   * Generate text via chat-completion with optional function calling (tools).
   * @param {object|array} promptObject - Prompt object {system, context, user} or message array
   * @param {object} options - {model, temperature, tools, maxTokens}
   * @returns {Promise<object>} - {message: string, toolCalls?: array}
   */
  async generateText(promptObject, { model, temperature = 0.7, tools = [], maxTokens = 1024, signal } = {}) {
    return await this.retryManager.execute(async () => {
      const openAIFunctions = tools.map((tool) => tool.toOpenAIFunction());
      const messages = Array.isArray(promptObject) ? promptObject : [
        ...(promptObject.system ? [{ role: "system", content: promptObject.system }] : []),
        ...(promptObject.context ? [{ role: "user", content: promptObject.context }] : []),
        ...(promptObject.user ? [{ role: "user", content: promptObject.user }] : [])
      ];

      const completion = await this.openai.chat.completions.create({
        model: model || this.model,
        messages,
        temperature,
        max_tokens: maxTokens,
        functions: openAIFunctions.length > 0 ? openAIFunctions : undefined,
        function_call: openAIFunctions.length > 0 ? "auto" : undefined,
      }, { signal });

      const choice = completion.choices[0].message;
      const state = completionState(completion.choices[0].finish_reason);
      const usage = completion.usage
        ? {
            prompt: completion.usage.prompt_tokens || 0,
            completion: completion.usage.completion_tokens || 0,
            total: completion.usage.total_tokens || 0,
          }
        : undefined;
      if (choice.function_call) {
        try {
          const parsed = JSON.parse(choice.function_call.arguments || "{}");
          return {
            message: "",
            ...state,
            toolCalls: [{
              name: choice.function_call.name,
              arguments: parsed,
              id: choice.function_call.id || `tool_use_${Date.now()}`
            }],
            usage,
          };
        } catch (err) {
          return {
            message: choice.content || "",
            ...state, completionStatus: 'uncertain',
            toolCalls: [{ name: choice.function_call.name, arguments: {}, id: `tool_use_${Date.now()}` }],
            usage,
          };
        }
      }
      return {
        message: choice.content || "",
        ...state,
        usage,
      };
    });
  }

  /**
   * Handle a second pass for tool call results.
   * @param {object|array} promptObject - Prompt object or message array
   * @param {object} toolCall - Tool call details {name, arguments, id}
   * @param {any} toolResult - Tool execution result
   * @param {object} config - {model, temperature, maxTokens}
   * @returns {Promise<string>} - Final response
   */
  async generateToolResult(promptObject, toolCall, toolResult, config = {}) {
    return await this.retryManager.execute(async () => {
      const messages = Array.isArray(promptObject) ? promptObject : [
        ...(promptObject.system ? [{ role: "system", content: promptObject.system }] : []),
        ...(promptObject.context ? [{ role: "user", content: promptObject.context }] : []),
        ...(promptObject.user ? [{ role: "user", content: promptObject.user }] : []),
        {
          role: "assistant",
          content: "",
          function_call: { name: toolCall.name, arguments: JSON.stringify(toolCall.arguments) },
        },
        {
          role: "function",
          name: toolCall.name,
          content: JSON.stringify(toolResult),
        },
      ];

      const completion = await this.openai.chat.completions.create({
        model: config.model || this.model,
        messages,
        temperature: config.temperature || 0.7,
        max_tokens: config.maxTokens || 1024,
      }, { signal: config.signal });

      return completion.choices[0].message.content || "";
    });
  }

  /**
   * Generate an image using a text-to-image model (e.g., DALL·E).
   * @param {object|array} promptObject - Prompt object or message array
   * @param {object} config - {model, size, returnBase64, n, maxTokens}
   * @returns {Promise<string[]|string>} - Array of image URLs or base64 strings
   */
  async generateImage(promptObject, { model = "dall-e-3", size = "1024x1024", returnBase64 = false, n = 1, maxTokens = 1024, signal } = {}) {
    return await this.retryManager.execute(async () => {
      const prompt = Array.isArray(promptObject)
        ? promptObject.filter(msg => msg.role === "user").map(msg => msg.content).join("\n")
        : `${promptObject.system ? `${promptObject.system}\n` : ""}${promptObject.context}${promptObject.user || ""}`.trim();

      const response = await this.openai.images.generate({
        model,
        prompt,
        n,
        size,
      }, { signal });

      if (!returnBase64) {
        return response.data.map(img => img.url);
      }

      const base64Array = await Promise.all(response.data.map(async (image) => {
        const res = await fetch(image.url, { signal, redirect: 'error' });
        if (!res.ok) throw new Error(`Failed to fetch image: ${res.statusText}`);
        const arrayBuffer = await res.arrayBuffer();
        const base64 = Buffer.from(arrayBuffer).toString("base64");
        return `data:image/png;base64,${base64}`;
      }));

      return base64Array;
    });
  }

  /**
   * Analyze an image using a vision model (e.g., GPT-4o).
   * @param {string|Buffer} imageData - URL, base64, or Buffer
   * @param {object} config - {prompt, model, maxTokens}
   * @returns {Promise<string>} - Image analysis result
   */
  async analyzeImage(imageData, config = {}) {
    return await this.retryManager.execute(async () => {
      const model = config.model || this.model;
      const promptObject = config.prompt || { user: "What's in this image?" };
      const maxTokens = config.maxTokens || 1024;

      let dataUrl = "";
      if (Buffer.isBuffer(imageData)) {
        const base64 = imageData.toString("base64");
        dataUrl = `data:image/jpeg;base64,${base64}`;
      } else if (typeof imageData === "string") {
        const lower = imageData.toLowerCase();
        if (lower.startsWith("data:image/") || lower.startsWith("http")) {
          dataUrl = imageData;
        } else {
          throw new Error("Unsupported imageData format. Must be a URL or base64 string.");
        }
      } else {
        throw new Error("Unsupported imageData format. Must be a URL, base64 string, or Buffer.");
      }

      // Build messages array
      const messages = [];
      if (Array.isArray(promptObject)) {
        // Extract text content from prompt messages
        for (const msg of promptObject) {
          if (msg.role === "system") {
            messages.push({ role: "system", content: msg.content });
          } else if (msg.role === "user") {
            messages.push({
              role: "user",
              content: [
                { type: "text", text: typeof msg.content === "string" ? msg.content : JSON.stringify(msg.content) },
              ],
            });
          }
        }
      } else {
        // Handle object-based prompt
        if (promptObject.system) {
          messages.push({ role: "system", content: promptObject.system });
        }
        if (promptObject.context) {
          messages.push({ role: "user", content: [{ type: "text", text: promptObject.context }] });
        }
        messages.push({
          role: "user",
          content: [
            { type: "text", text: promptObject.user || "What's in this image?" },
          ],
        });
      }

      // Add image to the last user message
      const lastMessage = messages[messages.length - 1];
      if (lastMessage.role === "user") {
        lastMessage.content.push({
          type: "image_url",
          image_url: { url: dataUrl, detail: "high" },
        });
      } else {
        messages.push({
          role: "user",
          content: [
            { type: "image_url", image_url: { url: dataUrl, detail: "high" } },
          ],
        });
      }

      const response = await this.openai.chat.completions.create({
        model,
        messages,
        max_tokens: maxTokens,
      }, { signal: config.signal });

      return response.choices[0].message.content || "";
    });
  }

  /**
   * Generate embeddings for text chunks.
   * @param {string[]} chunks - Array of text chunks
   * @param {object} options - {model}
   * @returns {Promise<object[]>} - Array of embedding objects
   */
  async embedChunks(chunks, { model = "text-embedding-ada-002", signal } = {}) {
    if (!Array.isArray(chunks) || !chunks.length || chunks.some(c => typeof c !== 'string' || !c.trim())) {
      throw new Error("embedChunks requires a non-empty array of non-empty strings.");
    }
    return await this.retryManager.execute(async () => {
      const response = await this.openai.embeddings.create({
        model,
        input: chunks,
        encoding_format: "float",
      }, { signal });
      return response.data;
    });
  }

  /**
   * Transcribe audio data to text.
   * @param {Buffer|string} audioData - Audio data as a Buffer, URL, or file path
   * @param {object} [options] - Configuration options {model, language}
   * @returns {Promise<string>} - Transcribed text
   */
  async transcribeAudio(audioData, config = {}) {
    return await this.retryManager.execute(async () => {
      const model = config.model || 'whisper-1';
      const supportedFormats = ['flac', 'm4a', 'mp3', 'mp4', 'mpeg', 'mpga', 'oga', 'ogg', 'wav', 'webm'];
      let audioFile;
      let tempPath;

      if (Buffer.isBuffer(audioData)) {
        tempPath = path.join(__dirname, `temp-audio-${Date.now()}.mp3`);
        fs.writeFileSync(tempPath, audioData);
        audioFile = fs.createReadStream(tempPath);
      } else if (typeof audioData === 'string') {
        if (audioData.startsWith('http') || audioData.startsWith('file://')) {
          audioFile = audioData;
        } else {
          const ext = path.extname(audioData).toLowerCase().slice(1);
          if (!supportedFormats.includes(ext)) {
            throw new Error(`Unsupported file format: ${ext}. Supported formats: ${supportedFormats.join(', ')}`);
          }
          audioFile = fs.createReadStream(audioData);
        }
      } else {
        throw new Error('Unsupported audioData format. Must be a URL, file path, or Buffer.');
      }

      try {
        const response = await this.openai.audio.transcriptions.create({
          model,
          file: audioFile,
          language: config.language || 'en',
        }, { signal: config.signal });
        return response.text;
      } finally {
        if (tempPath && fs.existsSync(tempPath)) {
          fs.unlinkSync(tempPath);
        }
      }
    });
  }

  /**
   * Generate audio from text (text-to-speech).
   * @param {string} text - Text to convert to audio
   * @param {object} [options] - Configuration options {model, voice, format}
   * @returns {Promise<Buffer>} - Audio data as a Buffer
   */
  async generateAudio(text, config = {}) {
    return await this.retryManager.execute(async () => {
      const model = config.model || 'tts-1';
      const voice = config.voice || 'alloy';
      const format = config.format || 'mp3';

      const response = await this.openai.audio.speech.create({
        model,
        voice,
        input: text,
        response_format: format,
      }, { signal: config.signal });

      const buffer = Buffer.from(await response.arrayBuffer());
      return buffer;
    });
  }

  /**
   * Analyze a video and generate a description.
   * @param {Buffer|string} videoData - Video data as a Buffer, URL, or file path
   * @param {object} [options] - Configuration options {model, prompt, maxTokens}
   * @returns {Promise<string>} - Video description text
   */
  async analyzeVideo(videoData, config = {}) {
    throw this._unsupportedCapability('analyzeVideo');
  }

  /**
   * Generate a video from text.
   * @param {string} text - Text prompt for video generation
   * @param {object} [options] - Configuration options {model, format, duration}
   * @returns {Promise<Buffer|string>} - Video data as a Buffer or URL
   */
  async generateVideo(text, config = {}) {
    throw this._unsupportedCapability('generateVideo');
  }
}

module.exports = { OpenAIAdapter };
