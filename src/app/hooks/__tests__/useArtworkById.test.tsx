import { renderHook, waitFor } from '@testing-library/react';
import axios from 'axios';
import { useArtworkById } from '../useArtworkById';

jest.mock('axios', () => ({ __esModule: true, default: { get: jest.fn() } }));

const mockGet = axios.get as jest.Mock;
const ids = [1, 2];

describe('useArtworkById', () => {
  beforeEach(() => {
    jest.spyOn(console, 'error').mockImplementation(() => {});
  });

  it('returns the artworks', async () => {
    mockGet.mockResolvedValue({ data: { objectID: 1, title: 'The Annunciation', primaryImage: 'https://images.metmuseum.org/1.jpg' } });
    const { result } = renderHook(() => useArtworkById(ids));

    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(result.current.data).toHaveLength(2);
    expect(result.current.error).toBeNull();
  });

  it('tries again when a request fails', async () => {
    mockGet.mockRejectedValueOnce(new Error('Request failed'));
    mockGet.mockResolvedValue({ data: { objectID: 1, title: 'The Annunciation', primaryImage: 'https://images.metmuseum.org/1.jpg' } });
    const { result } = renderHook(() => useArtworkById(ids));

    await waitFor(() => expect(result.current.loading).toBe(false), { timeout: 4000 });
    expect(result.current.data).toHaveLength(2);
    expect(result.current.error).toBeNull();
  });

  it('keeps the other artworks when one request fails', async () => {
    mockGet.mockImplementation(async (url: string) => {
      if (url.endsWith('/1')) throw new Error('Request failed');
      return { data: { objectID: 2, title: 'The Annunciation', primaryImage: 'https://images.metmuseum.org/2.jpg' } };
    });
    const { result } = renderHook(() => useArtworkById(ids));

    await waitFor(() => expect(result.current.loading).toBe(false), { timeout: 4000 });
    expect(result.current.data).toHaveLength(1);
    expect(result.current.error).toBeNull();
  });

  it('returns an error when all requests fail', async () => {
    mockGet.mockRejectedValue(new Error('Request failed'));
    const { result } = renderHook(() => useArtworkById(ids));

    await waitFor(() => expect(result.current.loading).toBe(false), { timeout: 4000 });
    expect(result.current.error).toBe('The works could not be loaded.');
  });
});
