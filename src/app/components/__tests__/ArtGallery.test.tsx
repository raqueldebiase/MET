import { render, screen } from '@testing-library/react';
import axios from 'axios';
import { ArtGallery } from '../organisms/ArtGallery';

jest.mock('axios', () => ({ __esModule: true, default: { get: jest.fn() } }));
const mockGet = axios.get as jest.Mock;

describe('ArtGallery', () => {
  beforeEach(() => {
    jest.spyOn(console, 'error').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.restoreAllMocks();
    mockGet.mockReset();
  });

  it('shows six works from the v1.1 search', async () => {
    mockGet.mockImplementation(async (url: string) => {
      if (url.includes('/v1.1/search')) {
        return { data: { total: 10, objectIDs: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] } };
      }
      if (url.includes('/v1/objects/')) {
        const id = Number(url.split('/').pop());
        return { data: { objectID: id, title: `Work ${id}`, primaryImage: `https://images.metmuseum.org/${id}.jpg` } };
      }
      throw new Error(`Unexpected request: ${url}`);
    });

    render(<ArtGallery />);

    expect(await screen.findAllByRole('heading', { name: /^Work \d+$/ })).toHaveLength(6);
  });

  it('shows a message when the search fails', async () => {
    mockGet.mockRejectedValue(new Error('Request failed'));

    render(<ArtGallery />);

    expect(await screen.findByText(/could not be loaded/i)).toBeInTheDocument();
  });
});
