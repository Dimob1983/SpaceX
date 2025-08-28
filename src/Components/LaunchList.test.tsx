import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { vi } from 'vitest';
import { Launch } from '../types/launches';
import LaunchList from './LaunchList';
import * as api from './getData';

const mockLaunches: Launch[] = [
  {
    mission_name: 'Mission 1',
    rocket: { rocket_name: 'Falcon 9' },
    details: 'Test details 1',
    links: { mission_patch_small: 'img1.png' },
  },
  {
    mission_name: 'Mission 2',
    rocket: { rocket_name: 'Falcon Heavy' },
    details: 'Test details 2',
    links: { mission_patch_small: 'img2.png' },
  },
];

describe('LaunchList', () => {
  beforeEach(() => {
    vi.spyOn(api, 'default').mockResolvedValue(mockLaunches);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  test('показывает состояние загрузки', () => {
    render(<LaunchList />);
    expect(screen.getByText(/Загрузка.../i)).toBeInTheDocument();
  });

  test('рендерит список запусков после загрузки', async () => {
    render(<LaunchList />);

    const cards = await screen.findAllByRole('heading', { level: 3 });
    expect(cards).toHaveLength(mockLaunches.length);
    expect(screen.getByText('Mission 1')).toBeInTheDocument();
    expect(screen.getByText('Mission 2')).toBeInTheDocument();
  });

  test('открывает и закрывает модальное окно', async () => {
    render(<LaunchList />);

    const button = await screen.findByRole('button', { name: /See more/i });
    fireEvent.click(button);

    expect(screen.getByText('Mission 1')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Close/i }));
    await waitFor(() =>
      expect(screen.queryByText('Mission 1')).not.toBeInTheDocument()
    );
  });
});
