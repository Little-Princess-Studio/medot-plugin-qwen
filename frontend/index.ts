import { pluginRegistry } from '@core/plugins/core/PluginRegistry';
import { QWEN_MODEL_CONTRIBUTIONS } from './modelContributions';
import { registerGenerationAdapters } from '@core/modelManagement/generationRegistry';

export default async function registerQwenPlugin(): Promise<boolean> {
  const registered = await pluginRegistry.register({
    id: 'generation-qwen', name: 'Qwen Image', version: '0.1.0', author: 'Medot Team',
    category: 'custom', contributes: { models: [...QWEN_MODEL_CONTRIBUTIONS] }
  }, new Map(), new Map());
  if (registered) registerGenerationAdapters('generation-qwen', [
    { id: 'qwen-local', provider: 'comfyui', model: 'qwen_image_2.1_int8_convrot.safetensors', sizes: ['512x512', '1024x1024'], referenceCount: 4, warmup: 'qwenTemplate' },
    { id: 'qwen-paired', provider: 'comfyui', model: 'qwen_image_2.1_int8_convrot.safetensors', pipeline: 'qwenTemplate', sizes: ['512x512', '1024x1024'], referenceCount: 2, warmup: 'qwenTemplate',
      walking: true, effectiveSize: '384×512', effectiveSizeLabel: 'assetCanvas.generation.templateSize', appearanceReview: true, pictureLabels: 'image' },
    { id: 'qwen-local-turbo', provider: 'comfyui', model: 'qwen_image_2.1_turbo_int8_convrot.safetensors', sizes: ['512x512', '1024x1024'], referenceCount: 4, warmup: 'qwenTurbo' },
    { id: 'qwen-paired-turbo', provider: 'comfyui', model: 'qwen_image_2.1_turbo_int8_convrot.safetensors', pipeline: 'qwenTurboTemplate', sizes: ['512x512', '1024x1024'], referenceCount: 2, warmup: 'qwenTurbo', walking: true, effectiveSize: '384×512', effectiveSizeLabel: 'assetCanvas.generation.templateSize', appearanceReview: true, pictureLabels: 'image' },
    { id: 'qwen-turbo', provider: 'dashscope', model: 'qwen-image-2.1-turbo', defaultForProvider: true, sizes: ['1024x1024'], referenceCount: 1 },
    { id: 'qwen-pro', provider: 'dashscope', model: 'qwen-image-2.1-pro', sizes: ['1024x1024'], referenceCount: 1 }
  ]);
  return registered;
}
