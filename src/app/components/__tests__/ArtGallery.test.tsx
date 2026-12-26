import { render, screen } from '@testing-library/react';
import { ArtGallery } from '../organisms/ArtGallery';
import { useArtworkByHighlight } from '../../hooks/useArtworkByHighlight';

jest.mock('../../hooks/useArtworkByHighlight', () => ({
  useArtworkByHighlight: jest.fn(),
}));

const mockHook = useArtworkByHighlight as jest.Mock;

describe('ArtGallery', () => {
  it('renders the artworks', () => {
    mockHook.mockReturnValue({
      artworks: [{ id: 1, title: 'Boating', imageUrl: 'https://images.metmuseum.org/boating.jpg' }],
      loading: false,
    });
    render(<ArtGallery />);

    expect(screen.getByText('Boating')).toBeInTheDocument();
  });

  it('renders a message when there are no artworks', () => {
    mockHook.mockReturnValue({ artworks: [], loading: false });
    render(<ArtGallery />);

    expect(screen.getByText('No works found.')).toBeInTheDocument();
  });
});
