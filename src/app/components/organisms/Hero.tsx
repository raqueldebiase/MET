

interface HeroProps {
  onButtonClick: () => void;
  imageUrl: string;
}


export const Hero: React.FC<HeroProps> = () => {

  return (
    <section className="md:h-screen flex items-center">
        <div className="max-w-96">
          <div className="card mb-8">
            <h1 className="text-4xl font-bold tracking-wider">VIRTUAL EXHIBITIONS</h1>
          </div>
          <p className="text-white text-lg tracking-wide mb-8">Explore works from The Metropolitan Museum of Art through a changing gallery and two themed exhibitions.</p>
        </div>
        
    </section>
  );
};
