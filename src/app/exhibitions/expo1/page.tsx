import AnnunciationExpo from "@/app/components/organisms/AnnunciationExpo";

const Expo1Page = () => {
  const exhibition = {
    title: 'Heavenly Heralds',
    description:
      'The Annunciation in Renaissance and Medieval Art.',
  };

  return (
    <section>
      <div className="relative h-screen bg-expo-1 bg-[10%_50%] bg-cover bg-no-repeat bg-top">
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 to-black/30"></div>
        <div className="relative h-full z-10 md:p-24 flex items-end md:items-center justify-end text-gray-100 ">
          <div className="max-w-lg text-left md:text-right backdrop-blur-md bg-white/20 rounded-sm p-4 md:p-8">
            <h1 className="text-2xl md:text-4xl font-bold">{exhibition.title}</h1>
            <p className="text-xl mt-4">{exhibition.description}</p>
          </div>
        </div>
      </div>

      <div className="intro container mx-auto pt-16 md:py-24 md:grid md:grid-cols-2 px-4 gap-24">
        <div className="intro-txt mb-8 ">
          <h2 className="text-3xl md:font-bold mb-8">Introduction</h2>
          <p className="mb-8 ">
            The Annunciation is the moment when the angel Gabriel tells Mary that she will bear a son. The Gospel of Luke gives the scene only a few lines, and artists had to decide the rest: the room, the gestures, the distance between the two figures.
          </p>
          <p>
            This exhibition brings together versions of the scene from the Met collection, in different materials and from different periods. Look for what repeats, such as the lily, the open book and the dove, and for what each artist changes. Select a work to see its object record.
          </p>
        </div>
        
        <div className="mt-8 salmo text-center flex items-center">
          <p className="text-gray-300  italic">
            26 In the sixth month, the angel Gabriel was sent from God to a city in Galilee called Nazareth,
            27 to a virgin betrothed to a man of the house of David, whose name was Joseph; the virgin&apos;s name was Mary.
            28 And coming to her, the angel said, Rejoice, highly favored one! The Lord is with you. 29 But when she saw him, she was greatly troubled at his words and wondered what kind of greeting this might be.
            30 Then the angel said to her, Do not be afraid, Mary, for you have found favor with God. (Luke 1:26-30)
          </p>
        </div>
      </div>
      <AnnunciationExpo />
    </section>
  );
};

export default Expo1Page;
