// src/llm/gemini.js
const { GoogleGenAI } = require('@google/genai');
const { BaseProvider } = require('@agnostic-agents/core');
const { randomUUID } = require('crypto');
const { geminiMessages, completionState } = require('@agnostic-agents/core');
const { RetryManager } = require('@agnostic-agents/core');
const fs = require('fs');
const path = require('path');

class GeminiAdapter extends BaseProvider {
  constructor(apiKey, config = {}) {
    super({
      capabilities: {
        toolCalling: true,
        embeddings: true,
        imageAnalysis: true,
        videoAnalysis: true,
        videoGeneration: false,
      },
    });
    this.apiKey = apiKey;
    // attempts: 1 disables the SDK's implicit retries; retries are owned by RetryManager.
    this.genAI = new GoogleGenAI({ apiKey, httpOptions: { retryOptions: { attempts: 1 } } });
    this.model = config.model || 'gemini-2.5-pro';
    this.retryManager = config.retryManager || this.retryManager;
  }

  async generateText(messages, config = {}) {
    const modelName = config.model || this.model;
    const native = geminiMessages(messages);
    const maxTokens = config.maxTokens || 1024;
    const tools = config.tools?.map(t => ({
      functionDeclarations: [{
        name: t.name,
        description: t.description,
        parametersJsonSchema: t.parameters,
      }],
    })) || [];

    const formattedMessages = native.contents;

    const response = await this.retryManager.execute(() => this.genAI.models.generateContent({
      model: modelName,
      contents: formattedMessages,
      config: {
        systemInstruction: native.systemInstruction,
        maxOutputTokens: maxTokens,
        temperature: config.temperature ?? 0.7,
        ...(tools.length ? { tools } : {}),
        abortSignal: config.signal,
      },
    }));

    const message = response.text ?? '';
    const toolCalls = (response.functionCalls || []).map(fc => ({
      id: `call_${randomUUID()}`,
      name: fc.name,
      arguments: fc.args,
    })) || [];

    return { message, toolCalls, ...completionState(response.candidates?.[0]?.finishReason) };
  }

  async generateToolResult(messages, toolCall, toolResult, config = {}) {
    const modelName = config.model || this.model;
    const native = geminiMessages(messages);
    const maxTokens = config.maxTokens || 1024;

    const formattedMessages = native.contents.concat({
      role: 'user',
      parts: [{ functionResponse: { name: toolCall.name, response: toolResult } }],
    });

    const response = await this.retryManager.execute(async () => {
      const result = await this.genAI.models.generateContent({
        model: modelName,
        contents: formattedMessages,
        config: { systemInstruction: native.systemInstruction, maxOutputTokens: maxTokens, abortSignal: config.signal },
      });
      return result.text ?? '';
    });

    return response;
  }

  async analyzeImage(imageData, config = {}) {
    const modelName = config.model || this.model;
    const maxTokens = config.maxTokens || 1024;
    const prompt = config.prompt || 'What’s in this image?';

    let dataUrl;
    if (Buffer.isBuffer(imageData)) {
      dataUrl = { mimeType: 'image/jpeg', data: imageData.toString('base64') };
    } else if (typeof imageData === 'string' && (imageData.startsWith('http') || imageData.startsWith('data:image/'))) {
      dataUrl = imageData;
    } else {
      throw new Error('Unsupported imageData format. Must be a URL, base64 string, or Buffer.');
    }

    const response = await this.retryManager.execute(async () => {
      const result = await this.genAI.models.generateContent({
        model: modelName,
        contents: [{ role: 'user', parts: [
          { text: typeof prompt === 'string' ? prompt : prompt.user || 'What’s in this image?' },
          typeof dataUrl === 'string' ? { fileData: { fileUri: dataUrl, mimeType: 'image/jpeg' } } : { inlineData: dataUrl },
        ] }],
        config: { maxOutputTokens: maxTokens, abortSignal: config.signal },
      });
      return result.text ?? '';
    });

    return response;
  }

  async embedChunks(texts, config = {}) {
    const modelName = config.model || 'gemini-embedding-001';

    const response = await this.retryManager.execute(async () => {
      const result = await this.genAI.models.embedContent({ model: modelName, contents: texts,
        config: { abortSignal: config.signal } });
      return result.embeddings.map(e => ({ embedding: e.values }));
    });

    return response;
  }

  /**
   * Analyze a video and generate a description.
   * @param {Buffer|string} videoData - Video data as a Buffer, URL, or file path
   * @param {object} [options] - Configuration options {model, prompt, maxTokens}
   * @returns {Promise<string>} - Video description text
   */
  async analyzeVideo(videoData, config = {}) {
    return await this.retryManager.execute(async () => {
      const promptObject = config.prompt || { user: 'Describe this video.' };
      const maxTokens = config.maxTokens || 1024;
      const supportedFormats = ['mp4', 'mov', 'mpeg', 'avi', 'webm'];
      let videoContent;

      if (Buffer.isBuffer(videoData)) {
        const tempPath = path.join(__dirname, `temp-video-${Date.now()}.mp4`);
        fs.writeFileSync(tempPath, videoData);
        videoContent = {
          fileData: {
            fileUri: `file://${tempPath}`,
            mimeType: 'video/mp4',
          },
        };
        fs.unlinkSync(tempPath);
      } else if (typeof videoData === 'string') {
        if (videoData.startsWith('http') || videoData.startsWith('file://')) {
          videoContent = {
            fileData: {
              fileUri: videoData,
              mimeType: 'video/mp4',
            },
          };
        } else {
          const ext = path.extname(videoData).toLowerCase().slice(1);
          if (!supportedFormats.includes(ext)) {
            throw new Error(`Unsupported file format: ${ext}. Supported formats: ${supportedFormats.join(', ')}`);
          }
          videoContent = {
            fileData: {
              fileUri: `file://${videoData}`,
              mimeType: `video/${ext === 'mov' ? 'mov' : 'mp4'}`,
            },
          };
        }
      } else {
        throw new Error('Unsupported videoData format. Must be a URL, file path, or Buffer.');
      }

      const promptParts = [];
      if (promptObject.system) promptParts.push(promptObject.system);
      if (promptObject.context) promptParts.push(promptObject.context);
      promptParts.push(promptObject.user || 'Describe this video.');

      const response = await this.genAI.models.generateContent({
        model: config.model || this.model,
        contents: [{ role: 'user', parts: [...promptParts.map(text => ({ text })), videoContent] }],
        config: { maxOutputTokens: maxTokens, abortSignal: config.signal },
      });

      return response.candidates?.[0]?.content?.parts?.[0]?.text || '';
    });
  }

  /**
   * Generate a video from text.
   * @param {string} text - Text prompt for video generation
   * @param {object} [options] - Configuration options {model, format, duration}
   * @returns {Promise<Buffer>} - Video data as a Buffer
   */
  async generateVideo(text, config = {}) {
    if (!this.genAI.models?.generateVideos || !this.genAI.operations?.getVideosOperation) {
      throw this._unsupportedCapability('generateVideo');
    }
    return await this.retryManager.execute(async () => {
      const model = config.model || 'veo-2.0-generate-001';
      const format = config.format || 'mp4';
      const duration = config.duration || 10; // Default duration in seconds
      const aspectRatio = config.aspectRatio || '16:9';

      // Start video generation operation
      let operation = await this.genAI.models.generateVideos({
        model,
        prompt: text,
        config: {
          personGeneration: config.personGeneration || 'dont_allow',
          aspectRatio,
        },
      });

      // Poll until operation is complete
      while (!operation.done) {
        await new Promise(resolve => setTimeout(resolve, 10000)); // Wait 10 seconds
        operation = await this.genAI.operations.getVideosOperation({
          operation,
        });
      }

      if (!operation.response?.generatedVideos?.length) {
        throw new Error('No video generated');
      }

      // Fetch the first generated video
      const videoUri = operation.response.generatedVideos[0].video?.uri;
      if (!videoUri) {
        throw new Error('No video URI returned');
      }

      const response = await fetch(`${videoUri}&key=${this.apiKey}`);
      if (!response.ok) {
        throw new Error(`Failed to fetch video: ${response.statusText}`);
      }

      // Convert response body to Buffer
      const arrayBuffer = await response.arrayBuffer();
      return Buffer.from(arrayBuffer);
    });
  }
}

module.exports = { GeminiAdapter };
