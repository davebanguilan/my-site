import type { Drawing } from '../scripts/drawings';

export interface Stop {
  label: string;
  drawing: Drawing;
  note: string;
}

// The buttons under the dot board, in order. The first one shows on load.
export const stops: Stop[] = [
  {
    label: 'Dave',
    drawing: 'dave',
    note: 'More than five years of web and mobile work in banking, consumer goods and consulting. Pick a year to see it.',
  },
  {
    label: '2021',
    drawing: 'phones',
    note: 'YouSource: a fleet tracking app that about 62 delivery drivers used to plan and follow their routes.',
  },
  {
    label: '2022',
    drawing: 'qr',
    note: 'RS2: transfers, bills payment and QR Ph in a banking app, with phase one delivered in six weeks.',
  },
  {
    label: '2023',
    drawing: 'lake',
    note: 'P&G: sales data moved into an Azure data lake, at around 80% lower setup and recurring cost.',
  },
  {
    label: '2024',
    drawing: 'tree',
    note: 'Accenture: owning UI architecture and reviews, and taking unit test coverage from 0 to 37% in two months.',
  },
  {
    label: 'Now',
    drawing: 'elifive',
    note: 'elifive.fyi: my own product, still in progress. It answers your question with a simple explanation and a short video.',
  },
];
