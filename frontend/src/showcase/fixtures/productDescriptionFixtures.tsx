import { ProductDescription } from '../../components/domain/ProductDescription';
import type { ScenarioDef } from '../types';

const MULTI_PARAGRAPH = `The APEX Gaming Laptop delivers uncompromising performance for competitive gaming and creative workloads. Powered by the latest Intel Core i9 processor and NVIDIA GeForce RTX 4080, it handles everything from AAA titles to 3D rendering with ease.

The 15.6" QHD display runs at 240 Hz with 1 ms response time, eliminating motion blur in fast-paced games. The IPS panel covers 100% of the sRGB color space for accurate color reproduction.

Featuring an advanced cooling system with dual fans and six heat pipes, sustained performance is maintained even during extended gaming sessions.`;

const SINGLE_PARAGRAPH = 'High-performance DDR5 RAM module designed for enthusiast builds. Plug-and-play compatibility with Intel and AMD platforms.';

const WITH_LINEBREAKS = `Key features:\nDDR5 technology\nXMP 3.0 support\nPlug-and-play installation`;

const productDescriptionScenarios: ScenarioDef[] = [
  {
    id: 'default',
    label: 'Multi-paragraph',
    description: 'Three paragraphs separated by double newlines.',
    render: () => (
      <div className="p-4 max-w-xl">
        <ProductDescription content={MULTI_PARAGRAPH} />
      </div>
    ),
  },
  {
    id: 'single',
    label: 'Single paragraph',
    description: 'Short single-paragraph description.',
    render: () => (
      <div className="p-4 max-w-xl">
        <ProductDescription content={SINGLE_PARAGRAPH} />
      </div>
    ),
  },
  {
    id: 'line-breaks',
    label: 'With line breaks',
    description: 'Single newlines preserved as <br> within paragraph.',
    render: () => (
      <div className="p-4 max-w-xl">
        <ProductDescription content={WITH_LINEBREAKS} />
      </div>
    ),
  },
  {
    id: 'empty',
    label: 'Null/empty',
    description: 'Null content renders nothing.',
    render: () => (
      <div className="p-4">
        <p className="text-body-sm text-text-secondary">(nothing rendered — content is null)</p>
        <ProductDescription content={null} />
      </div>
    ),
  },
];

export default productDescriptionScenarios;
