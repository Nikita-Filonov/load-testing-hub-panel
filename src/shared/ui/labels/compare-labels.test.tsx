import { expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { CompareLabel } from '@/entities/comparison/ui/labels/compare-label';
import { ResultCompareLabel } from '@/entities/result/ui/labels/result-compare-label';
import { CompareExplanationTooltipView } from '@/entities/comparison/ui/tooltips/compare-explain-tooltip-view';
import responses from '@/test/fixtures/api-responses.json';
import { BaseCompare } from '@/entities/comparison/types/compares';
import { ResultCompare } from '@/entities/result/types/result-compare';

it('opens the weighted comparison explanation and highlights a regression', async () => {
  const compare = {
    ...responses['/compares/compare-averages-with-scenario'].compare,
    compare: -20,
    highlight: true
  } as BaseCompare;
  render(<CompareLabel compare={compare} />);
  expect(screen.getByTestId('ErrorOutlineOutlinedIcon')).toBeInTheDocument();
  fireEvent.click(screen.getByText('-20% worse than comparable'));
  expect(await screen.findByRole('tooltip')).toHaveTextContent('Explanation');
  expect(screen.getByRole('tooltip')).toHaveTextContent(compare.explanation.formula);
});

it('opens the result comparison explanation for its context', async () => {
  const compare = {
    ...responses['/load-test-results']['items'][0].compare.compareWithAverage,
    compare: 15,
    highlight: true
  } as ResultCompare;
  render(<ResultCompareLabel compare={compare} context="average" />);
  fireEvent.click(screen.getByText('15% better than average'));
  expect(await screen.findByRole('tooltip')).toHaveTextContent(compare.explanation.formula);
  expect(screen.getByTestId('ErrorOutlineOutlinedIcon')).toBeInTheDocument();
});

it('renders no explanation when a result has none', () => {
  const { container } = render(<CompareExplanationTooltipView />);
  expect(container).toBeEmptyDOMElement();
});
