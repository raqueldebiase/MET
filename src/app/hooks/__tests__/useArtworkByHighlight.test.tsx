import { renderHook, waitFor } from '@testing-library/react';
import axios from 'axios';
import { useArtworkByHighlight } from '../useArtworkByHighlight';

jest.mock('axios', () => ({ __esModule: true, default: { get: jest.fn() } }));

const mockGet = axios.get as jest.Mock;

describe('useArtworkByHighlight', () => {
  beforeEach(() => {
    jest.spyOn(console, 'error').mockImplementation(() => {});
  });

  it('returns six different artworks', async () => {
    const objectIDs = Array.from({ length: 50 }, (_, i) => i + 1);
    mockGet.mockImplementation(async (url: string) => {
      if (url.includes('/search')) return { data: { objectIDs } };
      const id = Number(url.split('/').pop());
      return { data: { objectID: id, title: `Work ${id}`, primaryImage: `https://images.metmuseum.org/${id}.jpg` } };
    });
    const { result } = renderHook(() => useArtworkByHighlight());

    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(new Set(result.current.artworks.map((art) => art.id)).size).toBe(6);
  });

  it('returns no artworks when the search fails', async () => {
    mockGet.mockRejectedValue(new Error('Request failed'));
    const { result } = renderHook(() => useArtworkByHighlight());

    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(result.current.artworks).toHaveLength(0);
  });
});
