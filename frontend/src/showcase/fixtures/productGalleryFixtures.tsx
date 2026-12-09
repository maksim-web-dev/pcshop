import { ProductGallery } from '../../components/domain/ProductGallery';
import type { ScenarioDef } from '../types';

// 1×1 solid-color PNGs — no network request, always load immediately
const BLUE   = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAIAAACQd1PeAAAADklEQVQI12NgYGD4TwAAAWQBcV9BQQAAAABJRU5ErkJggg==';
const GREEN  = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAIAAACQd1PeAAAADklEQVQI12Ng+M9QDwADhQGAWjR9awAAAABJRU5ErkJggg==';
const RED    = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAIAAACQd1PeAAAADklEQVQI12Ng+P//HwAIBAMAgAE9pgAAAABJRU5ErkJggg==';
const PURPLE = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAIAAACQd1PeAAAADklEQVQI12Ng+P9/HwAIBAMAgAE9pgAAAABJRU5ErkJggg==';

const SAMPLE_IMAGES = [
  { url: BLUE,   alt: 'RTX 4080 front view' },
  { url: GREEN,  alt: 'RTX 4080 side view' },
  { url: RED,    alt: 'RTX 4080 ports' },
  { url: PURPLE, alt: 'RTX 4080 connectors' },
];

const productGalleryScenarios: ScenarioDef[] = [
  {
    id: 'default',
    label: 'Multiple images',
    description: 'Gallery with 4 images; thumbnails on left (desktop) or below (mobile).',
    render: () => (
      <div className="p-4 max-w-xl">
        <ProductGallery images={SAMPLE_IMAGES} productName="RTX 4080 Graphics Card" />
      </div>
    ),
  },
  {
    id: 'single',
    label: 'Single image (no thumbnails)',
    description: 'Only one image — thumbnail strip is hidden.',
    render: () => (
      <div className="p-4 max-w-xl">
        <ProductGallery images={[SAMPLE_IMAGES[0]]} productName="RTX 4080 Graphics Card" />
      </div>
    ),
  },
  {
    id: 'empty',
    label: 'No images',
    description: 'Empty images array — placeholder fills the main image area.',
    render: () => (
      <div className="p-4 max-w-xl">
        <ProductGallery images={[]} productName="RTX 4080 Graphics Card" />
      </div>
    ),
  },
  {
    id: 'loading',
    label: 'Loading state',
    description: 'Skeleton placeholders while product data loads.',
    render: () => (
      <div className="p-4 max-w-xl">
        <ProductGallery images={[]} productName="" loading />
      </div>
    ),
  },
];

export default productGalleryScenarios;